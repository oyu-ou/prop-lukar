SET @oldDomain = 'http://wordpress.p704797.webspaceconfig.de';
SET @newDomain = 'https://propvisionx.ddev.site';

UPDATE pvX_posts SET guid = replace(guid, @oldDomain, @newDomain);
UPDATE pvX_posts SET post_content = replace(post_content, @oldDomain, @newDomain);
UPDATE pvX_links SET link_url = replace(link_url, @oldDomain, @newDomain);
UPDATE pvX_links SET link_image = replace(link_image, @oldDomain, @newDomain);
UPDATE pvX_postmeta SET meta_value = replace(meta_value, @oldDomain, @newDomain);
UPDATE pvX_usermeta SET meta_value = replace(meta_value, @oldDomain, @newDomain);
UPDATE pvX_options SET option_value = replace(option_value, @oldDomain, @newDomain);

SET @oldDomain = 'https://p704797.webspaceconfig.de';
SET @newDomain = 'https://lukar.propvisionx.ddev.site';

UPDATE pvX_2_posts SET guid = replace(guid, @oldDomain, @newDomain);
UPDATE pvX_2_posts SET post_content = replace(post_content, @oldDomain, @newDomain);
UPDATE pvX_2_links SET link_url = replace(link_url, @oldDomain, @newDomain);
UPDATE pvX_2_links SET link_image = replace(link_image, @oldDomain, @newDomain);
UPDATE pvX_2_postmeta SET meta_value = replace(meta_value, @oldDomain, @newDomain);
UPDATE pvX_2_options SET option_value = replace(option_value, @oldDomain, @newDomain);

SET @oldDomainWithoutProtocol = 'wordpress.p704797.webspaceconfig.de';
SET @newDomainWithoutProtocol = 'propvisionx.ddev.site';
UPDATE pvX_blogs SET domain = replace(domain, @oldDomainWithoutProtocol, @newDomainWithoutProtocol);
UPDATE pvX_site SET domain = replace(domain, @oldDomainWithoutProtocol, @newDomainWithoutProtocol);
UPDATE pvX_sitemeta SET meta_value = replace(meta_value, @oldDomainWithoutProtocol, @newDomainWithoutProtocol);

SET @oldDomainWithoutProtocol = 'p704797.webspaceconfig.de';
SET @newDomainWithoutProtocol = 'lukar.propvisionx.ddev.site';
UPDATE pvX_blogs SET domain = replace(domain, @oldDomainWithoutProtocol, @newDomainWithoutProtocol);
UPDATE pvX_site SET domain = replace(domain, @oldDomainWithoutProtocol, @newDomainWithoutProtocol);
UPDATE pvX_sitemeta SET meta_value = replace(meta_value, @oldDomainWithoutProtocol, @newDomainWithoutProtocol);