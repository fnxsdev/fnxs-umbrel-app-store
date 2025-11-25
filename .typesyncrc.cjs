#!/usr/bin/env node

/**
 * @typedef {"dev"|"deps"|"optional"|"peer"} IDependencySection
 */

/**
 * @typedef {Object} ISyncOptions - Sync options
 * @property {string[]} [ignorePackages] - Ignore certain packages.
 * @property {IDependencySection|IDependencySection[]} [ignoreDeps] - Ignore certain deps
 * @property {string[]} [ignoreProjects] - Skip resolution of certain projects in the workspace.
 */
/**
 * @type {ISyncOptions}
 */
const typesSyncRc = {}

module.exports = typesSyncRc