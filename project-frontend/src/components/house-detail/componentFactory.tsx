"use client"
import React from 'react';
import type { RenderSpec } from '@/models/dto/render-specification';

// ============================================================================
// TypeScript Interfaces for Component Props
// ============================================================================

/**
 * Base props for all components in the factory system
 */
export interface BaseComponentProps {
  sectionTitle?: string;
  className?: string;
}

/**
 * Props for leaf components (components that display data)
 */
export interface LeafComponentProps extends BaseComponentProps {
  data: any;
}

/**
 * Props for composite components (containers that render other components)
 */
export interface CompositeComponentProps extends BaseComponentProps {
  components: RenderSpec[];
}

/**
 * Union type for all component props
 */
export type ComponentProps = LeafComponentProps | CompositeComponentProps;

// ============================================================================
// Component Registry
// ============================================================================

/**
 * Type definition for component registry
 */
export type FactoryComponentType<T = ComponentProps> = React.ComponentType<T>;

// Import only components used by backend
import { default as PageComponent } from './sub-components/PageComponent';
import { default as HeroSection } from './sub-components/HeroSection';
import { default as AllGalleryComponent } from './sub-components/AllGalleryComponent';
import { default as HouseGalleryComponent } from './sub-components/HouseGalleryComponent';
import { default as TabContainer } from './sub-components/TabContainer';
import { default as InformationContentComponent } from './sub-components/InformationContentComponent';
import { default as HouseRegistrationComponent } from './sub-components/HouseRegistrationComponent';

/**
 * Registry mapping component types to React components
 * This is where all components are registered
 */
export const COMPONENT_REGISTRY: Record<string, FactoryComponentType<ComponentProps>> = {
  // Backend component type mappings
  'house-detail-page': PageComponent as FactoryComponentType<ComponentProps>, // Root container component
  'house-hero': HeroSection as FactoryComponentType<ComponentProps>,
  'house-gallery': HouseGalleryComponent as FactoryComponentType<ComponentProps>,
  'information-tab': TabContainer as FactoryComponentType<ComponentProps>,
  'all-gallery': AllGalleryComponent as FactoryComponentType<ComponentProps>,
  'informationContent': InformationContentComponent as FactoryComponentType<ComponentProps>,
  'house-registration': HouseRegistrationComponent as FactoryComponentType<ComponentProps>,
};

/**
 * Register a component in the factory registry
 */
export function registerComponent(
  componentType: string,
  component: FactoryComponentType<ComponentProps>
): void {
  COMPONENT_REGISTRY[componentType] = component;
}

/**
 * Get a component from the registry
 */
export function getComponent(componentType: string): FactoryComponentType<ComponentProps> | null {
  return COMPONENT_REGISTRY[componentType] || null;
}

/**
 * Check if a component type is registered
 */
export function isComponentRegistered(componentType: string): boolean {
  return componentType in COMPONENT_REGISTRY;
}

/**
 * Get all registered component types
 */
export function getRegisteredComponentTypes(): string[] {
  return Object.keys(COMPONENT_REGISTRY);
}

// ============================================================================
// Error Boundary for Missing Components
// ============================================================================

interface ComponentFactoryErrorBoundaryState {
  hasError: boolean;
  componentType?: string;
}

interface ComponentFactoryErrorBoundaryProps {
  componentType: string;
  children: React.ReactNode;
}

/**
 * Error boundary to handle missing components gracefully
 */
export class ComponentFactoryErrorBoundary extends React.Component<
  ComponentFactoryErrorBoundaryProps,
  ComponentFactoryErrorBoundaryState
> {
  constructor(props: ComponentFactoryErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ComponentFactoryErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error(`Error rendering component "${this.props.componentType}":`, error, errorInfo);
    this.setState({ hasError: true, componentType: this.props.componentType });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="border-2 border-red-300 bg-red-50 p-4 rounded-lg">
          <div className="text-red-800 font-semibold">
            ❌ Component Error: {this.state.componentType || 'Unknown'}
          </div>
          <div className="text-red-600 text-sm mt-1">
            This component failed to render. Please check the console for details.
          </div>
          {process.env.NODE_ENV === 'development' && (
            <div className="text-red-500 text-xs mt-2">
              Component type "{this.state.componentType}" may not be registered in the factory.
            </div>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

// ============================================================================
// Helper Functions
// ============================================================================

/**
 * Determine if a component is composite or leaf based on RenderSpec
 */
export function isCompositeComponent(spec: RenderSpec): boolean {
  return spec.isComposite === true;
}

/**
 * Create a wrapper component for error handling
 */
export function withErrorBoundary(
  componentType: string,
  Component: FactoryComponentType<ComponentProps>
): FactoryComponentType<ComponentProps> {
  return (props: ComponentProps) => (
    <ComponentFactoryErrorBoundary componentType={componentType}>
      <Component {...props} />
    </ComponentFactoryErrorBoundary>
  );
}

// ============================================================================
// Development Helper
// ============================================================================

/**
 * List all registered components (development only)
 */
export function listRegisteredComponents(): void {
  if (process.env.NODE_ENV === 'development') {
    console.log('📦 Registered Components:');
    console.table(getRegisteredComponentTypes());
  }
}

/**
 * Validate that all required components are registered
 */
export function validateComponentRegistration(requiredTypes: string[]): {
  isValid: boolean;
  missing: string[];
} {
  const missing = requiredTypes.filter(type => !isComponentRegistered(type));
  return {
    isValid: missing.length === 0,
    missing
  };
}