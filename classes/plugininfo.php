<?php
// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * TinyMCE Componentes plugin information class.
 *
 * This file contains the plugin information class for the TinyMCE Componentes editor plugin,
 * which provides custom UI components for content creation in the TinyMCE editor.
 *
 * @package    tiny_componentes
 * @copyright  2025 CDEAD ENSP FIOCRUZ
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @author     CDEAD ENSP FIOCRUZ
 */

namespace tiny_componentes;

use editor_tiny\plugin;
use editor_tiny\plugin_with_configuration;

/**
 * Plugin information class for tiny_componentes.
 *
 * This class defines the plugin behavior, including capability checks
 * and configuration for the TinyMCE Componentes plugin.
 *
 * @package    tiny_componentes
 * @copyright  2025 CDEAD ENSP FIOCRUZ
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class plugininfo extends plugin implements
   plugin_with_configuration
{
    /**
     * Determine whether the plugin is enabled for the given context.
     *
     * This method checks if the current user has the capability to insert
     * componentes in the given context.
     *
     * @param \context $context The context where the editor is being used
     * @param array $options Additional options for the editor
     * @param array $fpoptions File picker options
     * @param \editor_tiny\editor|null $editor The editor instance
     * @return bool True if the user has permission to use the plugin
     */
    #[\Override]
    public static function is_enabled(
        \context $context,
        array $options,
        array $fpoptions,
        ?\editor_tiny\editor $editor = null
    ): bool {
        // Users must have permission to generate componentes.
        return has_capability('tiny/componentes:insere', $context);
    }

    /**
     * Get plugin-specific configuration for the given context.
     *
     * This method returns configuration options that will be passed to the
     * JavaScript plugin implementation.
     *
     * @param \context $context The context where the editor is being used
     * @param array $options Additional options for the editor
     * @param array $fpoptions File picker options
     * @param \editor_tiny\editor|null $editor The editor instance
     * @return array Configuration array for the plugin
     */
    #[\Override]
    public static function get_plugin_configuration_for_context(
        \context $context,
        array $options,
        array $fpoptions,
        ?\editor_tiny\editor $editor = null
    ): array {
        return [];
    }
}
