import { TEXT_BASE } from '../Constants';
import { AbstractPage } from './factory/AbstractPage';

export class DownloaderPage extends AbstractPage {
    constructor() {
        super({
            [TEXT_BASE.DOWNLOADER]: "#content",
            ["1102__________.png"]: "#content > div > a:nth-child(2)",
        });
    }
}
