const KEY = 'a10602956deec8e7cdcb5cfb217a0f59';
const HOST = 'https://tesorocrypto.com';
const URLS = [`${HOST}/`];

async function main() {
  const endpoint = `https://api.indexnow.org/indexnow`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: 'tesorocrypto.com',
      key: KEY,
      keyLocation: `${HOST}/${KEY}.txt`,
      urlList: URLS,
    }),
  });

  if (!res.ok && res.status !== 202) {
    console.error(`IndexNow failed: ${res.status} ${await res.text()}`);
    process.exit(1);
  }

  console.log(`IndexNow accepted (${res.status}): ${URLS.join(', ')}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
