const path = require('path');
const fs = require('fs-extra');
const handlebars = require('handlebars');
const rimraf = require('rimraf');
const { argv } = require('yargs')
  .option('id', { type: 'string', demandOption: true, describe: 'App ID' })
  .option('name', { type: 'string', demandOption: true, describe: 'App name' })
  .option('tagline', { type: 'string', demandOption: true, describe: 'App tagline' })
  .option('icon', { type: 'string', demandOption: true, describe: 'App icon URL' })
  .option('category', { type: 'string', demandOption: true, describe: 'App category' })
  .option('version', { type: 'string', demandOption: true, describe: 'App version' })
  .option('port', { type: 'number', demandOption: true, describe: 'App port' })
  .option('description', { type: 'string', demandOption: true, describe: 'App description' })
  .option('developer', { type: 'string', demandOption: true, describe: 'Developer name' })
  .option('website', { type: 'string', demandOption: true, describe: 'Developer website' })
  .option('submitter', { type: 'string', demandOption: true, describe: 'Submitter name' })
  .option('submission', { type: 'string', demandOption: true, describe: 'Submission URL' })
  .option('repo', { type: 'string', demandOption: true, describe: 'Repo URL' })
  .option('support', { type: 'string', demandOption: true, describe: 'Support URL' })
  .option('gallery1', { type: 'string', demandOption: true, describe: 'Gallery image 1' })
  .option('gallery2', { type: 'string', demandOption: true, describe: 'Gallery image 2' })
  .option('gallery3', { type: 'string', demandOption: true, describe: 'Gallery image 3' })
  .option('releaseNotes', { type: 'string', demandOption: true, describe: 'Release notes' })
  .option('output', { type: 'string', demandOption: true, describe: 'Output directory for new app' });

const templateDir = path.join(__dirname, '.template/app');
const outputDir = path.resolve(argv.output);

function renderTemplateFile(src, dest, context) {
  const content = fs.readFileSync(src, 'utf8');
  const template = handlebars.compile(content);
  const result = template(context);
  fs.writeFileSync(dest, result);
}

function copyAndRenderTemplates(templateDir, outputDir, context) {
  fs.ensureDirSync(outputDir);
  fs.readdirSync(templateDir).forEach(file => {
    const srcPath = path.join(templateDir, file);
    let destFile = file.replace(/\.hbs$/, '');
    const destPath = path.join(outputDir, destFile);
    if (fs.statSync(srcPath).isDirectory()) {
      copyAndRenderTemplates(srcPath, path.join(outputDir, file), context);
    } else if (file.endsWith('.hbs')) {
      renderTemplateFile(srcPath, destPath, context);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  });
}

if (fs.existsSync(outputDir)) {
  rimraf.sync(outputDir);
}

copyAndRenderTemplates(templateDir, outputDir, argv);

console.log(`Scaffolded new Umbrel app at ${outputDir}`);
