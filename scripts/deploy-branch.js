#!/usr/bin/env node
'use strict';
require('shelljs/global');
var path = require('path');

set('-e');
set('-v');

var branch = process.env.BRANCH_NAME && process.env.BRANCH_NAME.toLowerCase();
if (branch && branch !== 'gh-pages') {
  // deploy-to-gh-pages pushes the whole site, not just this preview: it merges the live
  // gh-pages content into .tmp with a no-overwrite copy. A .tmp left over from an earlier
  // build of this branch would win over the live root files and roll the site back to that
  // old snapshot, so always start from an empty folder.
  rm('-rf', '.tmp');
  var branchPath = path.join('.tmp', 'preview', branch, '/');
  mkdir('-p', branchPath);
  cp('-R', 'web/*', branchPath);
  exec('npm run swagger bundle -- -o ' + branchPath + 'swagger.json');

  var specFolder = path.join(branchPath, 'spec');
  mkdir('-p', specFolder);
  cp('-R', 'spec/translation_quality', specFolder);
  cp('-R', 'spec/file_translation', specFolder);
  cp('-R', 'spec/issues', specFolder);
  cp('-R', 'spec/job_batches_v1', specFolder);
  cp('-R', 'spec/job_batches_v2', specFolder);
  cp('-R', 'spec/connectors_import_v3', specFolder);
  cp('-R', 'spec/glossary_v3', specFolder);
  cp('-R', 'spec/webhooks_api', specFolder);
  cp('-R', 'spec/strings', specFolder);
  cp('-R', 'spec/tmm', specFolder);
  cp('-R', 'spec/workflow_strings', specFolder);
  cp('-R', 'spec/workflows', specFolder);
  cp('-R', 'spec/translations', specFolder);
  cp('-R', 'spec/content_assignments', specFolder);
  cp('-R', 'spec/people', specFolder);
  cp('-R', 'spec/string_instructions', specFolder);
  cp('-R', 'spec/ai_style_rules', specFolder);
  cp('-R', 'spec/lqa', specFolder);
  cp('-R', 'spec/api_common.yaml', specFolder);

  require('./bundle-refs')(branchPath);

  exec('deploy-to-gh-pages --update .tmp');
}
