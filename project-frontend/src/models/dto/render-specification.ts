/**
 * Render Specification Type Definitions
 *
 * This file contains basic type definitions for the dynamic house render specification system.
 * The system follows a Composite Design Pattern with leaf and composite components.
 */

// ============================================================================
// Base Interface
// ============================================================================

export interface RenderSpec {
  type: string;
  isComposite: boolean;
  value: any;
}

// ============================================================================
// Type Guards
// ============================================================================

/**
 * Type guard to check if a render spec is composite
 */
export function isCompositeRenderSpec(spec: RenderSpec): boolean {
  return spec.isComposite === true;
}

/**
 * Type guard to check if a render spec is a leaf component
 */
export function isLeafRenderSpec(spec: RenderSpec): boolean {
  return spec.isComposite === false;
}
