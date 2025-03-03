This is a fork of [Datopian's data explorer](https://github.com/datopian/data-explorer/tree/newdxp), originally built for [CKAN](https://ckan.org/).

Docs at: https://datahub.io/docs/dms/data-explorer

See also https://dxp01ode68.prod.acquia-sites.com/documentation/development/data-portal#data-explorer 

## Updating the sample data

The `public/index.html` file can be used for testing changes to the data explorer.

To update this file with the datapackage attribute from a data file:

1. `nvm use 18`
2. Run `node datapackage.js`, passing in the URL of the resource page, e.g. `node datapackage.js https://www.neso.energy/data-portal/negative-reserve-active-power-margin-nrapm-forecast/weekly_2-52_week_national_nrapm_forecast`
