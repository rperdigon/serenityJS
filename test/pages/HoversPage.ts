import { TEXT_BASE } from '../Constants';
import { AbstractPage } from './factory/AbstractPage';

export class HoversPage extends AbstractPage {
    constructor() {
        super({
            [TEXT_BASE.HOVERS]: "#content",
            ["first figure"]: "#content > div > div:nth-child(3) > img",
            ["Name user 1"]: "(//h5)[1]",
            ["second figure"]: "#content > div > div:nth-child(4) > img",
            ["Name user 2"]: "(//h5)[2]",
            ["third figure"]: "#content > div > div:nth-child(5) > img",
            ["Name user 3"]: "(//h5)[3]",
        });
    }
}
