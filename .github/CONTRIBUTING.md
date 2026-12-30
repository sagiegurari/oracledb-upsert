# Contribution Guidelines
<!-- markdownlint-disable required-headers -->

## Issues

Found a bug? Got a question? Want some enhancement?<br>
First place to go is the repository issues section, and I'll try to help as much as possible.

## Pull Requests

Fixed a bug or just want to provided additional functionality?<br>
Simply fork this repository, implement your changes and create a pull request.<br>
Few guidelines regarding pull requests:

* This repository is integrated with github actions for continuous integration.<br>

Your pull request build must pass (the build will run automatically).<br>
You can run the following command locally to ensure the build will pass:

````sh
npm test
````

* This library is using multiple code inspection tools to validate certain level of standards.<br>The configuration is part of the repository and you can set your favorite IDE using that configuration.<br>You can run the following command locally to ensure the code inspection passes:

````sh
npm run lint
````

* The lockfile overrides glob and minimatch in development tooling to address their published
  advisories. It also pins compatible cache dependencies, Mocha's strip-json-comments, and
  js-beautify's nopt (nopt 10 requires Node ^22.22.2) for Node 20 support. Stylelint is held
  at 17.16/config-standard 40 for the same reason; Stylelint 18/config-standard 41 require
  Node ^22.22.2. Revisit these overrides and holds when upstream tools update their
  dependencies or Node 20 support is dropped; run formatting, lint, documentation generation,
  and tests on both supported Node versions.

* There are many automatic unit tests as part of the library which provide full coverage of the functionality.<br>Any fix/enhancement must come with a set of tests to ensure it's working well.
