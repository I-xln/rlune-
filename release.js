"use strict";
const repository = "https://github.com/I-xln/rlune-";
function compatibleRelease(release) {
  if (!release || release.draft !== false || release.prerelease !== false || !Array.isArray(release.assets)) return;
  const tag = release.tag_name;
  if (typeof tag !== 'string' || !/^v?(?:0|[1-9]\d{0,4})(?:\.(?:0|[1-9]\d{0,4})){2}$/.test(tag)) return;
  const version = tag.replace(/^v/,'');
  const parts = version.split('.').map(Number);
  if (parts.some(n=>n>65535) || parts[0]<3 || (parts[0]===3 && parts[1]<8)) return;
  const root = repository+'/releases/download/'+tag+'/rlune-'+version+'-Windows-x64';
  const matches = (ext,max) => {
    const assets = release.assets.filter(a => a && a.name === 'rlune-'+version+'-Windows-x64.'+ext);
    return assets.length === 1 && assets[0].state === 'uploaded' &&
      Number.isSafeInteger(assets[0].size) && assets[0].size>0 && assets[0].size<=max;
  };
  if (matches('zip',64*1024*1024) && matches('sha256',256))
    return {version,zip:root+'.zip',sha:root+'.sha256'};
}
