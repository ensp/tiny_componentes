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
 * Capability definitions for tiny_componentes.
 *
 * This file defines the capabilities (permissions) that control who can use
 * the TinyMCE Componentes plugin features.
 *
 * @package    tiny_componentes
 * @copyright  2025 CDEAD ENSP FIOCRUZ
 * @license    http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 * @author     CDEAD ENSP FIOCRUZ
 */

defined('MOODLE_INTERNAL') || die();

$capabilities = [
    // Capability to insert componentes in TinyMCE editor.
    'tiny/componentes:insere' => [
        'captype' => 'read',
        'contextlevel' => CONTEXT_COURSE,
        'archetypes' => [
            'teacher' => CAP_ALLOW,
            'editingteacher' => CAP_ALLOW,
            'coursecreator' => CAP_ALLOW,
            'manager' => CAP_ALLOW,
        ],
    ],
];
