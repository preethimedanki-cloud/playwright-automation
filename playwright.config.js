// @ts-check
import { defineConfig, devices, expect } from '@playwright/test';
import { trace } from 'node:console';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',

 timeout : 100*1000,
 expect : {
  timeout : 5000,

 },

 reporter : 'html',

 /*reporter: [
    ['line'], 
    ['allure-playwright']
  ], */

use :
{
  /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
browserName : 'chromium',
headless: false,
screenshot : 'on',
trace :'retain-on-failure'
//trace : 'on'
}

});

module.exports = config