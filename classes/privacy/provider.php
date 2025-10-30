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
 * Privacy provider for tiny_componentes.
 *
 * This file declares that the TinyMCE Componentes plugin does not store
 * any personal user data.
 *
 * @package    tiny_componentes
 * @copyright  2025 CDEAD ENSP FIOCRUZ
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @author     CDEAD ENSP FIOCRUZ
 */

namespace tiny_componentes\privacy;

/**
 * Privacy provider implementation for tiny_componentes.
 *
 * This plugin does not store any personal data, as indicated by implementing
 * the null_provider interface.
 *
 * @package    tiny_componentes
 * @copyright  2025 CDEAD ENSP FIOCRUZ
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
class provider implements \core_privacy\local\metadata\null_provider {
    /**
     * Get the language string identifier for explaining why this plugin stores no data.
     *
     * @return string The language string identifier
     */
    #[\Override]
    public static function get_reason(): string {
        return 'privacy:metadata';
    }
}
