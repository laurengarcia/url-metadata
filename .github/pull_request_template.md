# Check one:
- [ ] I am reporting a bug.
- [ ] I am requesting a feature.

### Steps to reproduce (if bug):
1.
2.

### Feature request:
Describe the feature you would like here.
Please attach screenshots here if helpful.
___

### Contributors checklist:
- [ ] index.d.ts: ensure parameters, options & Result are still correct
- [ ] `npm run test`
- [ ] ensure ts example works in /example-typescript: `npm run start`
- [ ] ensure vite.js example works in /example-vite: `npm run dev`

### Maintainers checklist:
- [ ] `npm run test` on the new PR branch
- [ ] `squash and merge` PR to master
- [ ] switch to master, `git pull origin master` then `npm run test`
  - [ ] optional: spot-test with `npx jest test/<spot-check>.test.js`
- [ ] optional: test examples against packed local .tgz file
  - [ ] `npm pack`
  - [ ] `cd /example-typescript` then `npm install ../url-metadata-<version>.tgz`
  - [ ] build & start, ensure no errors
  - [ ] do same for other `/example-*` dirs
- [ ] update README (if applicable)
- [ ] update CHANGELOG (if applicable)
- [ ] update ROADMAP (if applicable)
- [ ] package.json: ensure engines.node version(s) still correct
    - [ ] test against older engine versions
    - [ ] ensure any new deps work too: `$ npm view <new package> engines`
- [ ] package.json: bump version, push commit to master
- [ ] `npm publish ./` or `npm publish ./ --tag latest-5` for 5.x.x line
- [ ] git tag new version
        `$ git pull origin master`
        `$ npm run test`
        `$ git tag 1.0`
        `$ git push origin 1.0`
