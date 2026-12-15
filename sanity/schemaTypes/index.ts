import { destination } from "./destination";
import { article, groupTour } from "./groupArticle";
import { faq, policyPage, review } from "./misc";
import { siteSettings } from "./siteSettings";
import { tourPackage } from "./tourPackage";

export const schemaTypes = [tourPackage, groupTour, destination, article, siteSettings, faq, review, policyPage];
