#!/usr/bin/env node
'use strict';
var Path = require('path');

require('shelljs/global');
set('-e');

// deploy-to-gh-pages merges the live gh-pages content in with a no-overwrite copy, so any
// file left over from an earlier build in a reused CI workspace would be force-pushed back
// to the live site in place of the current one. Always start from an empty folder.
rm('-rf', 'web_deploy');
mkdir('-p', 'web_deploy');

cp('-R', 'web/*', 'web_deploy/');

exec('npm run swagger build  --        -o web_deploy');
exec('npm run swagger bundle --        -o web_deploy/swagger.json');
exec('npm run swagger bundle -- --yaml -o web_deploy/swagger.yaml');


mkdir('-p', 'web_deploy/spec');
cp('-R', 'spec/translation_quality', 'web_deploy/spec');
cp('-R', 'spec/issues', 'web_deploy/spec');
cp('-R', 'spec/job_batches_v1', 'web_deploy/spec');
cp('-R', 'spec/job_batches_v2', 'web_deploy/spec');
cp('-R', 'spec/connectors_import_v3', 'web_deploy/spec');
cp('-R', 'spec/file_translation', 'web_deploy/spec');
cp('-R', 'spec/glossary_v3', 'web_deploy/spec');
cp('-R', 'spec/webhooks_api', 'web_deploy/spec');
cp('-R', 'spec/strings', 'web_deploy/spec');
cp('-R', 'spec/tmm', 'web_deploy/spec');
cp('-R', 'spec/workflow_strings', 'web_deploy/spec');
cp('-R', 'spec/workflows', 'web_deploy/spec');
cp('-R', 'spec/translations', 'web_deploy/spec');
cp('-R', 'spec/content_assignments', 'web_deploy/spec');
cp('-R', 'spec/people', 'web_deploy/spec');
cp('-R', 'spec/string_instructions', 'web_deploy/spec');
cp('-R', 'spec/ai_style_rules', 'web_deploy/spec');
cp('-R', 'spec/lqa', 'web_deploy/spec');
cp('-R', 'spec/api_common.yaml', 'web_deploy/spec');

require('./bundle-refs')('web_deploy');
