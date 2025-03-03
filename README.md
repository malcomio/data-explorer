This is a fork of [Datopian's data explorer](https://github.com/datopian/data-explorer/tree/newdxp), originally built for [CKAN](https://ckan.org/).

Docs at: https://datahub.io/docs/dms/data-explorer

See also https://dxp01ode68.prod.acquia-sites.com/documentation/development/data-portal#data-explorer 

## Build

To compile the code:

1. `nvm use 16`
2. `yarn build`

## Run locally

To run the React app locally with live reloading when you save changes:

1. `nvm use 16`
2. `yarn start`

## Usage within the NESO website.

To compile the code and update the Drupal module library, use the [data-explorer build script](https://code.acquia.com/dxp01/eso-website/-/blob/main/scripts/data-explorer-build.sh?ref_type=heads) - you will need to update the `explorer_dir` and `module_dir` values to match where you have the repositories cloned.
