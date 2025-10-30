# TinyMCE Componentes Plugin

A TinyMCE editor plugin for Moodle that provides custom UI components for enhanced content creation.

## Description

The TinyMCE Componentes plugin extends the Moodle TinyMCE editor with custom components including boxes, buttons, slides, heroes, sections, and other UI elements. This plugin allows course creators, teachers, and managers to easily insert pre-styled, responsive components into their course content without requiring HTML/CSS knowledge.

## Features

- **Custom UI Components**: Insert pre-built components like boxes, buttons, grids, heroes, slides, and sections
- **User-Friendly Interface**: Easy-to-use toolbar button for component insertion
- **Capability-Based Access**: Controlled access based on Moodle capabilities
- **Privacy Compliant**: Does not store any personal user data
- **Bilingual Support**: Includes English and Portuguese (Brazil) language strings

## Requirements

- Moodle 4.3 or later (2023100100)
- TinyMCE editor enabled in Moodle

## Installation

### Method 1: Manual Installation

1. Download the plugin code
2. Extract the contents to `lib/editor/tiny/plugins/componentes/` in your Moodle installation directory
3. Visit `Site administration > Notifications` to complete the installation
4. Configure plugin settings as needed

### Method 2: Via Moodle Plugin Directory

1. Go to `Site administration > Plugins > Install plugins`
2. Upload the plugin ZIP file
3. Follow the on-screen instructions to complete installation

## Configuration

After installation, the plugin is automatically available to users with the appropriate capability.

### Permissions

The plugin uses the following capability:

- `tiny/componentes:insere` - Allows users to insert components in the TinyMCE editor

By default, this capability is granted to:
- Teachers
- Editing teachers
- Course creators
- Managers

To modify permissions:
1. Go to `Site administration > Users > Permissions > Define roles`
2. Edit the relevant role
3. Search for "componentes"
4. Adjust the `tiny/componentes:insere` capability as needed

## Usage

1. Open any TinyMCE editor in Moodle (e.g., when editing a course activity or resource)
2. Look for the "Boxes" button in the TinyMCE toolbar
3. Click the button to access the component insertion interface
4. Select and configure your desired component
5. Insert the component into your content

## Available Components

The plugin provides the following components:

- **Boxes**: Styled content containers
- **Buttons**: Customizable call-to-action buttons
- **Grid Boxes**: Multi-column grid layouts
- **Heroes**: Large banner/hero sections
- **Sections**: Content section dividers
- **Slides**: Slideshow/carousel components
- **Themes**: Pre-designed theme templates

## Development

### File Structure

```
tiny_componentes/
├── amd/
│   ├── build/          # Minified JavaScript files
│   └── src/            # Source JavaScript files
├── classes/
│   ├── plugininfo.php  # Plugin information class
│   └── privacy/
│       └── provider.php # Privacy API implementation
├── db/
│   └── access.php      # Capability definitions
├── lang/
│   ├── en/             # English language strings
│   └── pt-br/          # Portuguese (Brazil) language strings
├── pix/                # Plugin icons
├── theme/              # Theme-specific templates
├── LICENSE             # GPL v3 license
├── README.md           # This file
└── version.php         # Plugin version information
```

### Building JavaScript

If you modify the JavaScript source files in `amd/src/`, you need to rebuild the minified versions:

```bash
npx grunt amd --root=/path/to/moodle
```

Or use the Moodle grunt configuration:

```bash
cd /path/to/moodle
grunt amd --root=.
```

## Support

For issues, questions, or contributions:

- **Issue Tracker**: Report bugs or request features through your Moodle plugin directory
- **Documentation**: See Moodle's TinyMCE plugin documentation
- **Community**: Discuss in Moodle forums

## Authors

**CDEAD ENSP FIOCRUZ**
- Coordenação de Desenvolvimento Educacional e Educação à Distância
- Escola Nacional de Saúde Pública Sergio Arouca
- Fundação Oswaldo Cruz

## License

This program is free software: you can redistribute it and/or modify it under the terms of the GNU General Public License as published by the Free Software Foundation, either version 3 of the License, or (at your option) any later version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for more details.

You should have received a copy of the GNU General Public License along with this program. If not, see <http://www.gnu.org/licenses/>.

## Changelog

### Version 2025040802 (2025-04-08)
- Initial release
- Support for custom UI components
- Capability-based access control
- Bilingual support (English and Portuguese)

## Acknowledgments

This plugin was developed by CDEAD ENSP FIOCRUZ to enhance the content creation experience in Moodle for educators and course creators.
