import { By, PageElement } from '@serenity-js/web';
import { TEXT_BASE } from '../Constants';
import { AbstractPage } from './factory/AbstractPage';

export class AddRemoveElementsPage extends AbstractPage {
    constructor() {
        super({
            [TEXT_BASE.ADD_REMOVE_ELEMENTS]: "#content",
            ["Add Element"]: PageElement.located(By.role('button', { name: 'Add Element' })),
            ["Delete"]: PageElement.located(By.role('button', { name: 'Delete' })),
        });
    }
}
