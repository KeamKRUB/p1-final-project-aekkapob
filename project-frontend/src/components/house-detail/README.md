# Dynamic House Detail Rendering System

## 📋 Overview

This folder contains a dynamic rendering system for house detail pages that replaces the old `RenderSpecComponent.tsx` with a cleaner, more maintainable architecture using a factory pattern.

## 🏗️ Architecture

### Core Components

1. **componentFactory.tsx** - Factory pattern with component registry and TypeScript interfaces
2. **DynamicRenderer.tsx** - Recursive renderer that handles both composite and leaf components
3. **sub-components/** - Individual components organized by type

### Component Types

#### Leaf Components (Display Data)
- `TextComponent` - Plain text display
- `TitleComponent` - Heading/title with different levels
- `PriceComponent` - Formatted price with currency
- `BadgeComponent` - Colored badges/tags
- `ImageComponent` - Image display with fallback
- `KeyValueComponent` - Key-value pairs
- `IconTextComponent` - Icon with text
- `ListItemComponent` - List items with markers
- `DividerComponent` - Horizontal/vertical dividers
- `MapComponent` - Map location placeholder
- `InformationContentComponent` - Backend information items with icon, label, value

#### Composite Components (Containers)
- `PageComponent` - Main page container
- `SectionComponent` - Section with title
- `CardComponent` - Card container with shadow
- `RowComponent` - Horizontal layout
- `ColumnComponent` - Vertical layout
- `GridComponent` - CSS grid layout
- `TwoColumnLayout` - Responsive two-column layout
- `TabContainer` - Tabbed interface
- `GalleryComponent` - Image galleries with different layouts

#### Display Components (Specialized)
- `HeroSection` - Hero banner with title, price, background
- `PropertyDetailsSection` - Dark-themed property details
- `AmenitiesSection` - Amenities grid/list display

## 🔗 Backend Integration

The system is designed to work with the backend `HouseRenderSpecFactory` that generates these component types:

### Backend Component Mappings
```typescript
houseHero → HeroSection
houseGallery → GalleryComponent (variant: 'hero')
informationTab → TabContainer
allGallery → GalleryComponent (variant: 'grid')
informationContent → InformationContentComponent
```

### Backend Data Structures

#### HouseHeroRenderSpec
```typescript
{
  primaryImageId: number,
  houseName: string,
  projectName: string,
  price: number
}
```

#### InformationTabRenderSpec
```typescript
{
  pages: [
    {
      contents: [
        {
          label: string,
          value: string,
          icon: string
        }
      ]
    }
  ]
}
```

#### GalleryRenderSpec
```typescript
{
  images: [
    {
      imageId: number,
      alt: string
    }
  ]
}
```

## 🎯 Usage

### Basic Usage
```typescript
import DynamicRenderer from '@/components/house-detail/DynamicRenderer';

<DynamicRenderer spec={renderSpec} />
```

### Component Registration
```typescript
import { registerComponent } from '@/components/house-detail/componentFactory';
import MyComponent from './MyComponent';

registerComponent('myComponent', MyComponent);
```

### Creating New Components

#### Leaf Component
```typescript
import { LeafComponentProps } from '../componentFactory';

interface MyComponentData {
  // Your data structure
}

export default function MyComponent({ data, sectionTitle, className }: LeafComponentProps) {
  const myData = data as MyComponentData;
  return <div className={className}>{myData.property}</div>;
}
```

#### Composite Component
```typescript
import { CompositeComponentProps } from '../componentFactory';
import DynamicRenderer from '../DynamicRenderer';

export default function MyContainer({ components, sectionTitle, className }: CompositeComponentProps) {
  return (
    <div className={className}>
      {components.map((child, index) => (
        <DynamicRenderer key={index} spec={child} />
      ))}
    </div>
  );
}
```

## 🛠️ Features

- ✅ **Type Safety** - Full TypeScript support
- ✅ **Error Boundaries** - Graceful error handling for missing components
- ✅ **Recursive Rendering** - Nested component support
- ✅ **Factory Pattern** - Easy component registration and management
- ✅ **Backend Integration** - Designed to work with backend render specifications
- ✅ **Responsive Design** - Mobile-first components
- ✅ **Accessibility** - Semantic HTML and ARIA support
- ✅ **Performance** - Optimized rendering with React

## 🔧 Development

### Adding New Components

1. Create component in `sub-components/`
2. Use proper interfaces (`LeafComponentProps` or `CompositeComponentProps`)
3. Register in `componentFactory.tsx`
4. Export from `sub-components/index.ts`

### Component Interface Standards

```typescript
// All components receive these props
interface BaseComponentProps {
  sectionTitle?: string;  // Optional section title
  className?: string;     // Additional CSS classes
}

// Leaf components display data
interface LeafComponentProps extends BaseComponentProps {
  data: any;  // Component-specific data
}

// Composite components contain other components
interface CompositeComponentProps extends BaseComponentProps {
  components: RenderSpec[];  // Child components to render
}
```

### Error Handling

The system includes comprehensive error handling:
- Missing components show development-friendly error messages
- Invalid data structures are handled gracefully
- Recursive component depth is protected
- Console warnings help with debugging

## 🧪 Testing

### Component Testing
```typescript
import { render, screen } from '@testing-library/react';
import DynamicRenderer from '../DynamicRenderer';

test('renders component correctly', () => {
  const spec = {
    type: 'text',
    isComposite: false,
    value: 'Hello World'
  };

  render(<DynamicRenderer spec={spec} />);
  expect(screen.getByText('Hello World')).toBeInTheDocument();
});
```

### Integration Testing
```typescript
test('handles nested components', () => {
  const spec = {
    type: 'section',
    isComposite: true,
    value: [
      { type: 'text', isComposite: false, value: 'Title' },
      { type: 'text', isComposite: false, value: 'Content' }
    ]
  };

  render(<DynamicRenderer spec={spec} />);
  expect(screen.getByText('Title')).toBeInTheDocument();
  expect(screen.getByText('Content')).toBeInTheDocument();
});
```

## 📝 Migration Guide

### From Old System
The old `RenderSpecComponent.tsx` used a large switch statement. The new system:

1. **Before**: Large switch case in one file
2. **After**: Individual components with factory registration

### Benefits
- ✅ Easier to maintain - Separate files for each component
- ✅ Easier to test - Components are isolated
- ✅ Type safety - TypeScript interfaces catch errors
- ✅ Extensible - Add new components without touching existing code
- ✅ Self-documenting - Clear component structure

## 🚀 Performance

- **Tree Shaking** - Only used components are bundled
- **React.memo** - Components are optimized for re-renders
- **Error Boundaries** - Errors don't crash the entire page
- **Lazy Loading** - Components can be loaded on demand

## 📱 Responsive Design

All components are designed mobile-first with:
- Responsive grids using Tailwind CSS
- Touch-friendly interactions
- Optimized images with proper aspect ratios
- Flexible layouts that work on all screen sizes

## 🔍 Debugging

### Development Mode
In development mode, the system provides:
- Detailed error messages
- Component type validation
- Missing component warnings
- Render specification debugging tools

### Console Helpers
```typescript
import { listRegisteredComponents } from '@/components/house-detail/componentFactory';

listRegisteredComponents(); // Shows all registered components
```