import { makeContentFactory, getBuildConfiguration } from '../infra/factories/content/content.factory';
import type content from '../../content/it-IT/site.json';
export function getContent(): typeof content { return makeContentFactory().make() as typeof content; }
export const basePath=getBuildConfiguration().basePath;
export const siteUrl=getBuildConfiguration().siteUrl;
