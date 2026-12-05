import {defineConfig,devices} from '@playwright/test';
export default defineConfig({testDir:'./tests/browser',timeout:30000,use:{baseURL:'http://127.0.0.1:4173',headless:true},projects:[{name:'chromium',use:{...devices['Desktop Chrome'],channel:'chrome',launchOptions:{args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']}}},{name:'webkit-iphone',use:{...devices['iPhone 13'],defaultBrowserType:'webkit'}}]});

