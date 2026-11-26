import { TEXT_BASE } from '../Constants';
import { AbstractPage } from './factory/AbstractPage';

export class DropdownPage extends AbstractPage {
    constructor() {
        super({
            [TEXT_BASE.DROPDOWN]: "#content",
            ["dropdown"]: "#dropdown",
        });
    }
}
