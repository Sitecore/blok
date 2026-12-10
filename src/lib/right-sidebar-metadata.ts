import type {
  RightSidebarLinks,
  TocSection,
} from "@/components/layout/right-sidebar";

export interface RightSidebarMetadata {
  links?: RightSidebarLinks;
  sections?: TocSection[];
}

// Default links for component pages
export const defaultComponentLinks: RightSidebarLinks = {
  shadcn: "https://ui.shadcn.com/docs/components/{$componentName}",
};

// Default sections for component pages
export const defaultComponentSections: TocSection[] = [
  { id: "preview", title: "Preview" },
  { id: "installation", title: "Installation" },
  { id: "usage", title: "Usage" },
];

export const rightSidebarMetadata: Record<string, RightSidebarMetadata> = {
  // ===== COMPONENT-SPECIFIC METADATA =====
  accordion: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/accordion",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=8164-5745&t=NScvPldB3fxBBWL8-1",
    },
  },
  "action-bar": {
    links: {
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=10195-6505&t=phPvYFQwTMa2lY7e-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
    ],
  },
  alert: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/alert",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14484&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "alert-primary", title: "Primary" },
          { id: "alert-success", title: "Success" },
          { id: "alert-danger", title: "Danger" },
          { id: "alert-warning", title: "Warning" },
          { id: "alert-closable", title: "Closable" },
          { id: "alert-button-link", title: "With Button Link" },
        ],
      },
    ],
  },
  "alert-dialog": {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/alert-dialog",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14510&t=NScvPldB3fxBBWL8-1",
    },
  },
  "aspect-ratio": {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/aspect-ratio",
    },
  },
  avatar: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/avatar",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14508&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "avatar-fallback", title: "Fallback" },
          { id: "avatar-large", title: "Large" },
          { id: "avatar-interactive", title: "Interactive" },
          { id: "avatar-menu", title: "Menu" },
        ],
      },
    ],
  },
  badge: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/badge",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14477&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "badge-sizing", title: "Sizing" },
          { id: "badge-color-schemes", title: "Color Schemes" },
          { id: "badge-bold", title: "Bold Variants" },
          { id: "badge-link", title: "Links" },
          { id: "badge-closable", title: "Closable" },
        ],
      },
    ],
  },
  breadcrumb: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/breadcrumb",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14479&t=NScvPldB3fxBBWL8-1",
    },
  },
  button: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/button",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14498&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "button-variants", title: "Variants" },
          { id: "button-sizing", title: "Sizing" },
          { id: "button-color-schemes", title: "Color Schemes" },
          { id: "button-icon-sizing", title: "Icon Sizing" },
          { id: "button-icon-text", title: "Icon with Text" },
          { id: "button-disabled", title: "Disabled States" },
          { id: "button-loading", title: "Loading" },
        ],
      },
    ],
  },
  calendar: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/calendar",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "calendar", title: "Single" },
          { id: "calendar-multiple", title: "Two Months" },
        ],
      },
    ],
  },
  card: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/card",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=8101-4778&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "card-elevation", title: "Elevation" },
          { id: "card-style", title: "Style" },
          { id: "card-padding", title: "Padding" },
          { id: "card-styled", title: "Styled Card" },
          { id: "card-versions", title: "Large & Compact" },
          { id: "card-vertical", title: "Vertical Detail" },
          { id: "card-vertical-medium", title: "Vertical Medium" },
          { id: "card-vertical-small", title: "Vertical Small" },
          { id: "card-horizontal-detail", title: "Horizontal Detail" },
          { id: "card-horizontal-normal", title: "Horizontal Normal" },
          { id: "card-horizontal-small", title: "Horizontal Small" },
        ],
      },
    ],
  },
  carousel: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/carousel",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "carousel-start-aligned", title: "Start Aligned" },
          { id: "carousel-negative-margin", title: "Negative Margin" },
        ],
      },
    ],
  },
  chart: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/chart",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "area-chart", title: "Area Chart" },
          { id: "bar-chart", title: "Bar Chart" },
          { id: "mixed-bar-chart", title: "Mixed Bar Chart" },
          { id: "line-chart", title: "Line Chart" },
          { id: "pie-chart", title: "Pie Chart" },
        ],
      },
    ],
  },
  checkbox: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/checkbox",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=312-447&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "checkbox-description", title: "With Description" },
          { id: "checkbox-disabled", title: "Disabled" },
          { id: "checkbox-label", title: "Enabled Label" },
          { id: "checkbox-nested", title: "Nested" },
        ],
      },
    ],
  },
  collapsible: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/collapsible",
    },
  },
  combobox: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/combobox",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "combobox-multiple", title: "Multiple" },
          { id: "combobox-clear-button", title: "Clear Button" },
          { id: "combobox-groups", title: "Groups" },
          { id: "combobox-custom-items", title: "Custom Items" },
          { id: "combobox-auto-highlight", title: "Auto Highlight" },
          { id: "combobox-input-group", title: "Input Group" },
          {
            id: "combobox-with-description",
            title: "Combobox With Description",
          },
        ],
      },
    ],
  },
  command: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/command",
    },
  },
  "context-menu": {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/context-menu",
    },
  },
  "date-picker": {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/date-picker",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=10437-6444&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "date-picker-simple", title: "Date Picker Simple" },
          { id: "date-picker-range", title: "Date Picker With Range" },
        ],
      },
    ],
  },
  dialog: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/dialog",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14505&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "dialog-scrollable", title: "Scrollable" },
          { id: "dialog-sticky-footer", title: "Sticky Footer" },
        ],
      },
    ],
  },
  editable: {
    links: {
      chakra: "https://www.chakra-ui.com/docs/components/editable",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "editable-textarea", title: "Textarea" },
          { id: "editable-error", title: "Editable with Error" },
        ],
      },
    ],
  },
  draggable: {
    links: {
      documentation: "https://docs.dndkit.com/",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "draggable-basic", title: "Basic Drag and Drop" },
          { id: "draggable-custom-handle", title: "Custom Handle" },
          { id: "draggable-sortable-drop", title: "Drag, Drop & Sort" },
        ],
      },
    ],
  },
  drawer: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/drawer",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14509&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "drawer-scrollable", title: "Scrollable Drawer" },
          { id: "drawer-direction", title: "Drawer Directions" },
        ],
      },
    ],
  },
  "dropdown-menu": {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/dropdown-menu",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "dropdown-menu-checkboxes", title: "Dropdown Menu Checkboxes" },
          {
            id: "dropdown-menu-radio-group",
            title: "Dropdown Menu Radio Group Demo",
          },
          { id: "dropdown-menu-avatar", title: "Dropdown Menu With Avatar" },
          {
            id: "dropdown-menu-avatar-only",
            title: "Dropdown Menu Avatar Only",
          },
          { id: "dropdown-menu-icon-color", title: "Dropdown Menu Icon Color" },
          {
            id: "dropdown-menu-with-description",
            title: "Dropdown Menu With Description",
          },
        ],
      },
    ],
  },
  "empty-states": {
    links: {
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14511&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "empty-states-no-results", title: "No Search Results" },
          { id: "empty-states-nothing-created", title: "Nothing Created" },
          { id: "empty-states-error", title: "Error" },
          { id: "empty-states-without-image", title: "Without image" },
        ],
      },
    ],
  },
  "error-states": {
    links: {},
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "error-states-generic", title: "Generic" },
          { id: "error-states-400", title: "Bad Request (400)" },
          { id: "error-states-401", title: "Unauthorized (401)" },
          { id: "error-states-403", title: "Forbidden (403)" },
          { id: "error-states-404", title: "Page Not Found (404)" },
          { id: "error-states-500", title: "Internal Server Error (500)" },
          { id: "error-states-503", title: "Service Unavailable (503)" },
        ],
      },
    ],
  },
  field: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/field",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "field-input", title: "Input" },
          { id: "field-textarea", title: "Textarea" },
          { id: "field-select", title: "Select" },
          { id: "field-checkbox", title: "Checkbox" },
          { id: "field-radio-group", title: "Radio Group" },
          { id: "field-switch", title: "Switch" },
          { id: "field-with-separator", title: "With Separator" },
          { id: "field-with-error", title: "With Error" },
          { id: "field-input-icon", title: "Input with Icon" },
          { id: "field-input-addon", title: "Input with Addon" },
          { id: "field-disabled", title: "Disabled" },
          { id: "field-readonly", title: "ReadOnly" },
          { id: "field-small", title: "Small Size" },
          { id: "field-input-types", title: "Input Types" },
        ],
      },
    ],
  },
  filter: {
    links: {},
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "filter-input", title: "Filter Input" },
          { id: "filter-single-select", title: "Filter Single Select" },
          { id: "filter-multi-select", title: "Filter Multi Select" },
          { id: "filter-with-search", title: "Filter with Search" },
          { id: "filter-with-avatar", title: "Filter with image/avatar" },
          {
            id: "filter-infinite-scroll",
            title: "Filter with infinite scroll",
          },
        ],
      },
    ],
  },
  "hover-card": {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/hover-card",
    },
  },
  icon: {
    links: {},
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "icon-variants", title: "Variants" },
          { id: "icon-sizing", title: "Sizing" },
          { id: "icon-color-schemes", title: "Color Schemes" },
          { id: "icon-subtle", title: "Subtle Variants" },
          { id: "icon-filled", title: "Filled Variants" },
          // { id: "sitecore-logos", title: "Sitecore Logos" },
        ],
      },
    ],
  },
  input: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/input",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14494&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "input-email", title: "Email" },
          { id: "input-text", title: "Text" },
          { id: "input-password", title: "Password" },
          { id: "input-file", title: "File" },
          { id: "input-disabled", title: "Disabled" },
        ],
      },
    ],
  },
  "input-group": {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/input-group",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "input-group-url", title: "URL" },
          { id: "input-group-dropdown", title: "Dropdown" },
        ],
      },
    ],
  },
  "search-input": {
    links: {},
  },
  inputOtp: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/input-otp",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "inputOtp-pattern", title: "Pattern" },
          { id: "inputOtp-spacing", title: "With Spacing" },
        ],
      },
    ],
  },
  kbd: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/kbd",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "kbd-group", title: "Group" },
          { id: "kbd-button", title: "Button" },
          { id: "kbd-tooltip", title: "Tooltip" },
          { id: "kbd-shortcut", title: "Keyboard Shortcuts" },
        ],
      },
    ],
  },
  label: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/label",
    },
  },
  "navigation-menu": {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/navigation-menu",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [{ id: "navigation-menu-secondary", title: "Secondary" }],
      },
    ],
  },
  pagination: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/pagination",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14478&t=NScvPldB3fxBBWL8-1",
    },
  },
  popover: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/popover",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=9143-6120&t=NScvPldB3fxBBWL8-1",
    },
  },
  progress: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/progress",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=7069-16457&t=NScvPldB3fxBBWL8-1",
    },
  },
  // TEMP: prompt-input disabled
  // "prompt-input": {
  //   links: {},
  //   sections: [
  //     { id: "preview", title: "Preview" },
  //     { id: "installation", title: "Installation" },
  //     { id: "usage", title: "Usage" },
  //     {
  //       id: "examples",
  //       title: "Examples",
  //       children: [
  //         { id: "prompt-input-floating", title: "Floating" },
  //         { id: "prompt-input-queued", title: "Queued" },
  //         { id: "prompt-input-questions", title: "Questions" },
  //       ],
  //     },
  //   ],
  // },
  "radio-group": {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/radio-group",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=316-158&t=NScvPldB3fxBBWL8-1",
    },
  },
  resizable: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/resizable",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "resizable-vertical", title: "Vertical" },
          { id: "resizable-handle", title: "Handle" },
        ],
      },
    ],
  },
  "scroll-area": {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/scroll-area",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "scroll-area", title: "Vertical" },
          { id: "scroll-area-horizontal", title: "Horizontal" },
        ],
      },
    ],
  },
  select: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/select",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=3727-14331&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "select-large-list", title: "Large List" },
          { id: "select-icon", title: "With Icon" },
          { id: "select-disabled", title: "Disabled" },
        ],
      },
    ],
  },
  "select-react": {
    links: {},
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [{ id: "virtualized-select", title: "Virtualized Select" }],
      },
    ],
  },
  separator: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/separator",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14475&t=NScvPldB3fxBBWL8-1",
    },
  },
  sheet: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/sheet",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14509&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [{ id: "sheet-directions", title: "Directions" }],
      },
    ],
  },
  sidebar: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/sidebar",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6990-12387&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "sidebar-default", title: "Default" },
          { id: "sidebar-leading-icon", title: "Leading Icon" },
          { id: "sidebar-trailing-icon", title: "Trailing Icon" },
          { id: "sidebar-icon-combination", title: "Icon Combination" },
        ],
      },
    ],
  },
  skeleton: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/skeleton",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=9145-8142&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [{ id: "skeleton-card", title: "Card List" }],
      },
    ],
  },
  slider: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/slider",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=3798-14446&t=NScvPldB3fxBBWL8-1",
    },
  },
  sonner: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/sonner",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=7069-16459&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "sonner", title: "Default" },
          { id: "sonner-success", title: "Success" },
          { id: "sonner-warning", title: "Warning" },
          { id: "sonner-error", title: "Error" },
          { id: "sonner-action", title: "Action" },
          { id: "sonner-closable", title: "Closable" },
        ],
      },
    ],
  },
  "circular-progress": {
    links: {},
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
    ],
  },
  spinner: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/spinner",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=7069-16458&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [{ id: "spinner-size", title: "Size" }],
      },
    ],
  },
  "stack-navigation": {
    links: {
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=10256-14999&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "stack-navigation-horizontal", title: "Horizontal" },
          { id: "stack-navigation-horizontal-tabs", title: "Horizontal Tabs" },
          { id: "stack-navigation-color-schemes", title: "Color Schemes" },
        ],
      },
    ],
  },
  stepper: {
    links: {},
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
    ],
  },
  switch: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/switch",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=318-158&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "switch", title: "Primary" },
          { id: "switch-danger", title: "Danger" },
          { id: "switch-success", title: "Success" },
        ],
      },
    ],
  },
  table: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/table",
      figma:
        "https://www.figma.com/design/liab04R7gzEYiK1AtveQ6q/Blok?m=auto&node-id=8769-14689&t=ibDyUmE486XYfSEr-1",
      platformPatterns:
        "https://www.figma.com/design/n8ChYyFGZENvDIu9Wn4Qvm/%F0%9F%8D%A2-Platform-patterns?node-id=213-26296&t=uX2Skywrdq7CSQr1-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "table-sm", title: "Small" },
          { id: "table-lg", title: "Large" },
          { id: "table-sticky-scroll", title: "Sticky header & scroll" },
          { id: "table-pinned", title: "Scroll & pin" },
        ],
      },
    ],
  },
  tabs: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/tabs",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14482&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "tabs-line", title: "Line Variant" },
          { id: "tabs-line-icon", title: "Line Variant with Icons" },
          { id: "tabs-soft-rounded", title: "Soft Rounded Variant" },
          { id: "tabs-icons", title: "With Icons" },
        ],
      },
    ],
  },
  textarea: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/textarea",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=3968-15028&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "textarea-invalid", title: "Invalid" },
          { id: "textarea-with-label", title: "With Label" },
          {
            id: "textarea-with-label-and-description",
            title: "With Label and Description",
          },
          { id: "textarea-disabled", title: "Disabled" },
          { id: "textarea-small", title: "Small" },
          { id: "textarea-large", title: "Large" },
          { id: "textarea-with-default-value", title: "With Default Value" },
        ],
      },
    ],
  },
  "time-picker": {
    links: {},
  },
  toggle: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/toggle",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=7069-16468&t=NScvPldB3fxBBWL8-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "toggle-sizes", title: "Sizes" },
          { id: "toggle-variants", title: "Variants" },
        ],
      },
    ],
  },
  "toggle-group": {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/toggle-group",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "toggle-group-square", title: "Square Variant" },
          { id: "toggle-group-rounded", title: "Rounded Variant" },
          { id: "toggle-group-sizes", title: "Sizes" },
        ],
      },
    ],
  },
  tooltip: {
    links: {
      shadcn: "https://ui.shadcn.com/docs/components/tooltip",
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=7069-16463&t=NScvPldB3fxBBWL8-1",
    },
  },
  topbar: {
    links: {
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=6748-14480&t=NScvPldB3fxBBWL8-1",
    },
  },
  timeline: {
    links: {},
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "timeline-variants", title: "Variants" },
          { id: "timeline-sizes", title: "Sizes" },
          { id: "timeline-connector-variants", title: "Connector Variants" },
        ],
      },
    ],
  },

  // ===== BLOK-SPECIFIC METADATA =====
  collaboration: {
    links: {
      figma:
        "https://www.figma.com/design/x0CUbrC5Kjcuk64VPCnbgz/Blok-Components?m=auto&node-id=12635-12702&t=lmjHbhiQJqZWNi7i-1",
    },
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
    ],
  },
  "sidebar-rhs": {
    links: {},
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [{ id: "sidebar-rhs-fixed", title: "Fixed" }],
      },
    ],
  },
  "all-site": {
    links: {},
  },
  "pinned-site": {
    links: {},
  },
  "site-card": {
    links: {},
  },
  "dashboard-widget": {
    links: {},
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          {
            id: "dashboard-widget-white-bg-large",
            title: "White widget",
          },
          {
            id: "dashboard-widget-gray-bg-large",
            title: "Gray widget",
          },
        ],
      },
    ],
  },
  "marketplace-app-icon": {
    links: {},
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          { id: "marketplace-app-icon-sizes", title: "Sizes" },
          { id: "marketplace-app-icon-fallback", title: "Fallback" },
        ],
      },
    ],
  },
  "page-header": {
    links: {},
    sections: [
      { id: "preview", title: "Preview" },
      { id: "installation", title: "Installation" },
      { id: "usage", title: "Usage" },
      {
        id: "examples",
        title: "Examples",
        children: [
          {
            id: "page-header-site-summary",
            title: "Site summary",
          },
          {
            id: "page-header-top-nav-mini",
            title: "Top nav mini",
          },
          {
            id: "page-header-site-summary-white",
            title: "Site summary white",
          },
        ],
      },
    ],
  },
  // ===== THEMING-SPECIFIC METADATA =====

  // "theming-colors": {
  //   links: {
  //     documentation: "https://blok.sitecore.com/theming/colors",
  //     figma: "#",
  //   },
  // },

  // ===== GRAPHICS-SPECIFIC METADATA =====
  // "graphics-animations": {
  //   links: {
  //     figma: "#",
  //   },
  // },
};

export function getRightSidebarMetadata(key: string): RightSidebarMetadata {
  const metadata = rightSidebarMetadata[key];

  // Get the links and replace {$componentName} placeholder with the actual key
  const links = metadata?.links || defaultComponentLinks;
  const processedLinks = { ...links };

  // Replace {$componentName} in shadcn link if it exists
  if (processedLinks.shadcn && typeof processedLinks.shadcn === "string") {
    processedLinks.shadcn = processedLinks.shadcn.replace(
      "{$componentName}",
      key,
    );
  }

  return {
    links: processedLinks,
    sections: metadata?.sections || defaultComponentSections,
  };
}

export function getShadcnUrl(componentName: string): string {
  return `https://ui.shadcn.com/docs/components/${componentName}`;
}

export type { TocSection, RightSidebarLinks };
