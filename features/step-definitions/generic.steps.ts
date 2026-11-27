import { Given, Then, When } from '@cucumber/cucumber';
import { Ensure, equals, includes } from '@serenity-js/assertions';
import { Actor, actorInTheSpotlight, AssertionError, Wait } from '@serenity-js/core';
import { PlaywrightPage } from '@serenity-js/playwright';
import { BrowseTheWeb, Click, Enter, Hover, isClickable, isEnabled, isVisible, Navigate, Select, Selected } from '@serenity-js/web';
import { promises as fs } from 'node:fs';
import * as path from 'node:path';

import { PageFactory, SetCurrentPage } from '../../test/pages/factory/PageFactory';
import { resolveElementExpectation, Timeouts } from '../../test/waits';

/**
 * Navigates to a specified website URL.
 * @param {string} url - The URL to navigate to.
 * @example Given go to web "https://example.com"
 */
Given('{actor} go to web {string}', async (actor: Actor, url: string) =>
    await actor.attemptsTo(
        Navigate.to(url),
    )
);

/**
 * Verifies that a named element on the current page is visible.
 * Automatically waits up to default timeout for the page root element to appear.
 *
 * @param {string} page - The locator key registered in the current page object.
 * @example Then check to "Chat" has loaded
 */
Then('check to {string} has loaded', async (page: string) => {
    PageFactory.setCurrentPage(page);
    const pageElement = PageFactory.getCurrentPage().getElement(page);

    await actorInTheSpotlight().attemptsTo(
        SetCurrentPage.to(page),
        Wait.upTo(Timeouts.DEFAULT).until(pageElement, isVisible()),
        Ensure.that(
            pageElement,
            isVisible(),
        ).otherwiseFailWith(AssertionError, `Page "${page}" has not loaded within ${Timeouts.DEFAULT}.`),
    );
});


/**
 * Verifies that an element matches the expected state.
 * Waits up to Timeouts.DEFAULT before checking to avoid race conditions.
 *
 * @param {string} element - Element locator key.
 * @param {string} state - Expected state (visible, invisible, present, clickable, enabled, etc.).
 * @example Then verify the element "Message" is "visible"
 */
Then('verify the element {string} is {string}', async (element: string, state: string) => {
    const target = PageFactory.getCurrentPage().getElement(element);
    const expectation = resolveElementExpectation(state);

    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Timeouts.DEFAULT).until(target, expectation),
        Ensure.that(target, expectation),
    );
});

/**
 * Verifies that an element's text contains the expected value.
 * Synchronizes with dynamic updates before asserting.
 *
 * @param {string} element - Element locator key.
 * @param {string} text - Expected substring.
 * @example Then verify the text element "Room" include "lobby"
 */
Then('verify the text element {string} include {string}', async (element: string, text: string) => {
    const target = PageFactory.getCurrentPage().getElement(element);

    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Timeouts.DEFAULT).until(target.text(), includes(text)),
        Ensure.that(target.text(), includes(text)),
    );
});

/**
 * Verifies that an element's text exactly equals the expected value.
 * Synchronizes with dynamic updates before asserting.
 *
 * @param {string} element - Element locator key.
 * @param {string} text - Expected exact text.
 * @example Then verify the text element "Message" is "Test joined"
 */
Then('verify the text element {string} is {string}', async (element: string, text: string) => {
    const target = PageFactory.getCurrentPage().getElement(element);

    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Timeouts.DEFAULT).until(target.text(), equals(text)),
        Ensure.that(target.text(), equals(text)),
    );
});

// ==========================================
// INTERACTION STEPS (RESILIENT)
// ==========================================

/**
 * Clicks on a named element on the current page.
 * Waits for the element to be clickable first.
 *
 * @param {string} element - The locator key registered in the current page object.
 * @example When click on "loginButton"
 */
When('click on {string}', async (element: string) => {
    const target = PageFactory.getCurrentPage().getElement(element);

    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Timeouts.DEFAULT).until(target, isClickable()),
        Click.on(target),
    );
});

/**
 * Hover on a named element on the current page.
 * Waits for the element to be clickable first.
 *
 * @param {string} element - The locator key registered in the current page object.
 * @example When hover on "loginButton"
 */
When('hover on {string}', async (element: string) => {
    const target = PageFactory.getCurrentPage().getElement(element);

    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Timeouts.DEFAULT).until(target, isClickable()),
        Hover.over(target)
    );
});

/**
 * Selects a radio button by clicking on it.
 * Waits for the element to be clickable first.
 *
 * @param {string} element - The locator key registered in the current page object.
 * @example When select radio button "genderRadio"
 */
When('select radio button {string}', async (element: string) => {
    const target = PageFactory.getCurrentPage().getElement(element);

    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Timeouts.DEFAULT).until(target, isClickable()),
        Click.on(target),
    );
});

/**
 * Selects a checkbox by clicking on it.
 * Waits for the element to be clickable first.
 *
 * @param {string} element - The locator key registered in the current page object.
 * @example When select checkbox "rememberMeCheckbox"
 */
When('select checkbox {string}', async (element: string) => {
    const target = PageFactory.getCurrentPage().getElement(element);

    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Timeouts.DEFAULT).until(target, isClickable()),
        Click.on(target),
    );
});

/**
 * Sends text into an element.
 * Waits for the element to be enabled first.
 *
 * @param {string} text - The text to send.
 * @param {string} element - The locator key of the element.
 * @example When send text "John Doe" into "nameInput"
 */
When('send text {string} into {string}', async (text: string, element: string) => {
    const target = PageFactory.getCurrentPage().getElement(element);

    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Timeouts.DEFAULT).until(target, isEnabled()),
        Enter.theValue(text).into(target),
    );
});

/**
 * Selects an option from a native dropdown (<select>) by its visible text.
 * Waits for the element to be enabled first.
 *
 * @param {string} option - The visible text of the option to select.
 * @param {string} element - The locator key of the dropdown.
 * @example When select option "Option 1" from "dropdown"
 */
When('select option {string} from {string}', async (option: string, element: string) => {
    const target = PageFactory.getCurrentPage().getElement(element);

    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Timeouts.DEFAULT).until(target, isEnabled()),
        Select.option(option).from(target),
    );
});

/**
 * Selects an option from a native dropdown (<select>) by its value attribute.
 * Waits for the element to be enabled first.
 *
 * @param {string} value - The value attribute of the option to select.
 * @param {string} element - The locator key of the dropdown.
 * @example When select value "2" from "dropdown"
 */
When('select value {string} from {string}', async (value: string, element: string) => {
    const target = PageFactory.getCurrentPage().getElement(element);

    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Timeouts.DEFAULT).until(target, isEnabled()),
        Select.value(value).from(target),
    );
});

/**
 * Verifies that the selected option's visible text in a dropdown equals the expected value.
 *
 * @param {string} element - The locator key of the dropdown.
 * @param {string} option - Expected visible text of the selected option.
 * @example Then verify the selected option of "dropdown" is "Option 1"
 */
Then('verify the selected option of {string} is {string}', async (element: string, option: string) => {
    const target = PageFactory.getCurrentPage().getElement(element);

    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Timeouts.DEFAULT).until(Selected.optionIn(target), equals(option)),
        Ensure.that(Selected.optionIn(target), equals(option)),
    );
});

// Reutiliza codigo a partir de este punto y refactoriza los metodos en adelante:

const DOWNLOAD_DIR = path.resolve(process.cwd(), 'test-results', 'downloads');

let downloadedFilePath: string | undefined;
let downloadedFileName: string | undefined;

/**
 * Downloads a file from a named element.
 *
 * @example When download file "some-file.txt" from "downloadFile"
 */
When('download file {string} from {string}', async (expectedFileName: string, element: string) => {
    const target = PageFactory.getCurrentPage().getElement(element);

    // Click on the element to download the file.
    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Timeouts.DEFAULT).until(target, isClickable()),
        Click.on(target),
    );

    const actor = actorInTheSpotlight();

    // Obtain the underlying Playwright Page.
    const serenityPage = await BrowseTheWeb.as(actor).currentPage() as PlaywrightPage;
    const page = await serenityPage.nativePage();

    // // Register the download listener BEFORE clicking.
    const downloadPromise = page.waitForEvent('download', {
        timeout: Timeouts.DEFAULT.inMilliseconds(),
    });

    await actorInTheSpotlight().attemptsTo(
        Wait.upTo(Timeouts.DEFAULT).until(target, isClickable()),
        Click.on(target),
    );


    const download = await downloadPromise;

    downloadedFileName = download.suggestedFilename();

    if (downloadedFileName !== expectedFileName) {
        throw new Error(
            `Expected downloaded file "${expectedFileName}", ` +
            `but received "${downloadedFileName}".`,
        );
    }

    downloadedFilePath = path.join(
        DOWNLOAD_DIR,
        downloadedFileName,
    );

    await download.saveAs(downloadedFilePath);

    const failure = await download.failure();

    if (failure) {
        throw new Error(`Download failed: ${failure}`);
    }
});

/**
 * Verifies that the downloaded file exists.
 */
Then('verify the downloaded file exists', async () => {
    if (!downloadedFilePath) {
        throw new Error('No downloaded file has been registered.');
    }

    const stats = await fs.stat(downloadedFilePath);

    await actorInTheSpotlight().attemptsTo(
        Ensure.that(stats.isFile(), equals(true)),
    );
});

/**
 * Verifies that the downloaded file is not empty.
 */
Then('verify the downloaded file is not empty', async () => {
    if (!downloadedFilePath) {
        throw new Error('No downloaded file has been registered.');
    }

    const stats = await fs.stat(downloadedFilePath);

    await actorInTheSpotlight().attemptsTo(
        Ensure.that(stats.size > 0, equals(true)),
    );
});
