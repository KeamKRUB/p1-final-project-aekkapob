"use client"
import React from 'react';
import type { RenderSpec } from '@/models/dto/render-specification';
import {
  getComponent,
  getRegisteredComponentTypes,
  isCompositeComponent,
  ComponentFactoryErrorBoundary,
  withErrorBoundary
} from './componentFactory';

// ============================================================================
// Dynamic Renderer Component
// ============================================================================

interface DynamicRendererProps {
  spec: RenderSpec;
  className?: string;
}

/**
 * DynamicRenderer - A recursive component that renders UI based on RenderSpec
 *
 * This component:
 * 1. Determines if the spec is composite or leaf
 * 2. Looks up the appropriate component from the factory registry
 * 3. Passes the correct props based on component type
 * 4. Handles errors gracefully with error boundaries
 * 5. Recursively renders child components for composite types
 */
const DynamicRenderer: React.FC<DynamicRendererProps> = ({
  spec,
  className
}) => {
  // Validate spec
  if (!spec || typeof spec !== 'object') {
    console.error('Invalid RenderSpec provided to DynamicRenderer:', spec);
    return (
      <div className="border-2 border-red-300 bg-red-50 p-4 rounded-lg">
        <div className="text-red-800 font-semibold">
          ❌ Invalid Render Specification
        </div>
        <div className="text-red-600 text-sm mt-1">
          The render specification is invalid or missing.
        </div>
      </div>
    );
  }

  const { type, isComposite, value } = spec;

  // Validate component type
  if (!type || typeof type !== 'string') {
    console.error('RenderSpec missing valid type:', spec);
    return (
      <div className="border-2 border-orange-300 bg-orange-50 p-4 rounded-lg">
        <div className="text-orange-800 font-semibold">
          ⚠️ Missing Component Type
        </div>
        <div className="text-orange-600 text-sm mt-1">
          Component type is not specified in the render specification.
        </div>
      </div>
    );
  }

  // Get component from registry
  const Component = getComponent(type);

  if (!Component) {
    console.error(`Component "${type}" not found in registry`);
    return (
      <ComponentFactoryErrorBoundary componentType={type}>
        <div className="border-2 border-yellow-300 bg-yellow-50 p-4 rounded-lg">
          <div className="text-yellow-800 font-semibold">
            ⚠️ Component Not Found: {type}
          </div>
          <div className="text-yellow-600 text-sm mt-1">
            Component "{type}" is not registered in the factory.
          </div>
          {process.env.NODE_ENV === 'development' && (
            <div className="text-yellow-500 text-xs mt-2">
              Available components: {getRegisteredComponentTypes().length > 0 ? 'Check console' : 'None registered'}
            </div>
          )}
        </div>
      </ComponentFactoryErrorBoundary>
    );
  }

  // Prepare props based on component type
  let props: any = {
    className
  };

  if (isCompositeComponent(spec)) {
    // Composite component - pass children as components array
    if (!Array.isArray(value)) {
      console.error(`Composite component "${type}" has invalid children:`, value);
      return (
        <div className="border-2 border-red-300 bg-red-50 p-4 rounded-lg">
          <div className="text-red-800 font-semibold">
            ❌ Invalid Children for Composite: {type}
          </div>
          <div className="text-red-600 text-sm mt-1">
            Composite components require an array of children.
          </div>
        </div>
      );
    }

    props.components = value;
  } else {
    // Leaf component - pass data
    props.data = value;
  }

  // Wrap component with error boundary and render
  const WrappedComponent = withErrorBoundary(type, Component);

  return (
    <ComponentFactoryErrorBoundary componentType={type}>
      <WrappedComponent {...props} />
    </ComponentFactoryErrorBoundary>
  );
};

// ============================================================================
// Helper Components
// ============================================================================

/**
 * Renders multiple components from an array of RenderSpec
 */
interface MultiRendererProps {
  specs: RenderSpec[];
  className?: string;
}

export const MultiRenderer: React.FC<MultiRendererProps> = ({
  specs,
  className
}) => {
  if (!Array.isArray(specs)) {
    console.error('MultiRenderer requires an array of RenderSpec:', specs);
    return null;
  }

  return (
    <div className={className}>
      {specs.map((spec, _index) => (
        <DynamicRenderer key={_index} spec={spec} />
      ))}
    </div>
  );
};

/**
 * Renders components with a wrapper element and optional title
 */
interface SectionRendererProps {
  spec: RenderSpec;
  wrapperClassName?: string;
  titleClassName?: string;
  showTitle?: boolean;
}

export const SectionRenderer: React.FC<SectionRendererProps> = ({
  spec,
  wrapperClassName = "space-y-4",
  showTitle = true
}) => {
  const _hasTitle = showTitle;

  return (
    <section className={wrapperClassName}>
      <DynamicRenderer spec={spec} />
    </section>
  );
};

// ============================================================================
// Development Tools
// ============================================================================

/**
 * Development component to show component structure
 */
export const RenderSpecDebugger: React.FC<{ spec: RenderSpec }> = ({ spec }) => {
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <details className="border border-gray-300 rounded p-2 mb-4">
      <summary className="cursor-pointer text-sm font-mono text-gray-600">
        🐛 Debug: {spec.type} {spec.isComposite ? '(Composite)' : '(Leaf)'}
      </summary>
      <pre className="text-xs text-gray-500 mt-2 overflow-auto">
        {JSON.stringify(spec, null, 2)}
      </pre>
    </details>
  );
};

// ============================================================================
// Exports
// ============================================================================

export default DynamicRenderer;
export { DynamicRenderer as RenderComponent };