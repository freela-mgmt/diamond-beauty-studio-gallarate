import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const [repository,origin]=process.argv.slice(2);
if(!repository || !/^[a-zA-Z0-9._-]+$/.test(repository)) throw new Error('A valid repository name is required');
const url=new URL(origin);if(url.protocol!=='https:')throw new Error('An HTTPS origin is required');
for(const app of ['web','docs']){const file=`apps/${app}/config/default.json`;const config=JSON.parse(readFileSync(file,'utf8'));config.basePath=`/${repository}${app==='docs'?'/docs':''}`;config.siteUrl=url.origin;writeFileSync(file,JSON.stringify(config,null,2)+'\n');const folder=`apps/${app}/public`;mkdirSync(folder,{recursive:true});writeFileSync(`${folder}/robots.txt`,'User-agent: *\nDisallow: /\n');writeFileSync(`${folder}/sitemap.xml`,`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${config.siteUrl}${config.basePath}/</loc></url></urlset>\n`);}
