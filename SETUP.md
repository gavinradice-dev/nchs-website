# One-time setup: free hosting on GitHub Pages

For whoever manages the website. Volunteers editing content only need `README.md`.

Hosting is free with GitHub Pages. The only cost stays the yearly domain renewal the Society already pays.

## 1. Put the site on GitHub

1. Create a free GitHub **organization** for the Society, so the site doesn't depend on one person's account.
2. In it, create a **public** repository. Free GitHub Pages needs a public repository, which means the files and their edit history are public. That's fine for a public website.
3. Click **Add file → Upload files** and drag in everything in this folder, including the `photos` folder. Click **Commit changes**.

## 2. Turn on GitHub Pages

1. In the repository, go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, then **main** and **/ (root)**, and click **Save**.
3. After a minute or two the site is live at `https://<organization>.github.io/<repository>/`. Check every page before moving the domain.

## 3. Point northcastlehistoricalsociety.org at it

Do this only after step 2 works. The `CNAME` file isn't in the folder on purpose: adding the domain before DNS is ready would send visitors from the github.io address to a domain that doesn't work yet.

1. Find the login for the company where the domain is renewed (the registrar). Open its **DNS** settings.
2. Delete the records that point the domain at the old Google Site: anything mentioning `ghs.googlehosted.com` or Google addresses. **Leave any MX or TXT records alone.** Those handle email and verification.
3. Add these records:

| Type | Name / Host | Value |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `<organization>.github.io` |

4. Back in GitHub, under **Settings → Pages → Custom domain**, enter `northcastlehistoricalsociety.org` and click **Save**. GitHub adds the `CNAME` file to the repository by itself.
5. When the DNS check passes (minutes to a day), tick **Enforce HTTPS**.
6. Recommended: in the organization's settings, under **Pages**, verify the domain. This stops anyone else from claiming it on GitHub.
7. Once the new site loads at the domain, remove the custom domain from the old Google Site and unpublish it.

GitHub publishes these addresses in its Pages documentation under "Managing a custom domain". Check them there if anything doesn't connect.

## 4. Add volunteers

In the organization, go to **People → Invite member**. Give editors **Write** access to the repository. Then send them `README.md`.
