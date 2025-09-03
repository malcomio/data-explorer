This is a fork of [Datopian's data explorer](https://github.com/datopian/data-explorer/tree/newdxp), originally built for [CKAN](https://ckan.org/).

Docs at: https://datahub.io/docs/dms/data-explorer

See also https://dxp01ode68.prod.acquia-sites.com/documentation/development/data-portal#data-explorer 

## Build

To compile the code:

1. `nvm use 22`
2. `yarn build`

## Run locally

To run the React app locally with live reloading when you save changes:

1. `nvm use 22`
2. `yarn start`

## Usage within the NESO website.

To compile the code and update the Drupal module library, use the [data-explorer build script](https://code.acquia.com/dxp01/eso-website/-/blob/main/scripts/data-explorer-build.sh?ref_type=heads):

1. in your local copy of `eso-website`, update the `explorer_dir` and `module_dir` values to match where you have the repositories cloned.
2. run `scripts/data-explorer-build.sh`
3. commit the changes in `eso-website/docroot/modules/custom/dockan`

## Updating the sample data

The `public/index.html` file can be used for testing changes to the data explorer.

To update this file with the datapackage attribute from a data file:

1. `nvm use 18`
2. Run `node datapackage.js`, passing in the URL of the resource page, e.g. `node datapackage.js https://www.neso.energy/data-portal/negative-reserve-active-power-margin-nrapm-forecast/weekly_2-52_week_national_nrapm_forecast`
