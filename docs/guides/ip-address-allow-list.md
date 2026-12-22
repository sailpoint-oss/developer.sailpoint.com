---
id: ip-address-allow-list
title: IP Address Allow List
pagination_label: IP Address Allow List
sidebar_label: IP Address Allow List
sidebar_position: 2
sidebar_class_name: allowList
keywords: ['connectivity', 'connectors', 'workflows', 'allowlist', 'ip address']
description: Create an IP Address Allow List​.
slug: /guides/ip-address-allow-list
tags: ['Connectivity', 'connectors', 'workflows', 'allowlist', 'ip address']
---

## Overview

Some SaaS services like Workflows and SaaS Connectivity might need to reach out to internal resources to perform operations inside a customer environment. Instead of opening up those internal resources to the entire internet, you can create an IP Address Allow List so that you can be sure that all SaaS resources can access them while restricting the IP Address range to only allow what is required.

:::info

The IP addresses in this guide are the source IP addresses that SailPoint uses when your tenant sends requests to your systems. Add them to the allow list of your own network, for example your firewall, proxy, or the inbound rules of the internal resource. This allow list controls inbound traffic from SailPoint into your network.

Do not add these IP addresses to the network restriction settings in your SailPoint tenant. Those settings control which of your company's IP addresses can access your tenant. To configure them, refer to [Troubleshooting](#troubleshooting).

:::

## Finding your Tenant's Region

In order to create an IP Address Allow list, you need to know what region your tenant is hosted in. If you don't know this, you can find it by using one of two processes:

### Finding your tenant using the admin console

In the admin console of SailPoint Identity Security, go to **Admin > Global > System Setting > Product Licenses**. Your tenant's host region is listed under **REGION** (example us-east-1).

<a id="finding-your-tenant-programatically-using-the-ip-address-returned-by-identity-security-cloud" class="legacy-anchor"></a>

### Finding your tenant programatically using the IP address returned by SailPoint Identity Security

If you can't access the admin console or you want to dynamically find the region through code, follow these steps to find it:

1. Find the IP address of your tenant by sending an API request in Postman or through any other API framework:

![img](./img/postman1.PNG)

2. After a succesful call to SailPoint Identity Security, hover over the globe icon in the response window in postman to get the IP address:

![img](./img/postman2.PNG)

3. Download the [IP Address ranges from AWS](https://ip-ranges.amazonaws.com/ip-ranges.json)

4. Compare the IP address found when calling SailPoint Identity Security to the list provided by AWS to determine where your tenant is hosted. You can run a simple Python script to easily find what region the IP address belongs to:

```python
from ipaddress import ip_network, ip_address
import json

def find_aws_region(ip):
  # You can download this file from https://ip-ranges.amazonaws.com/ip-ranges.json
  ip_json = json.load(open('ip-ranges.json'))
  prefixes = ip_json['prefixes']
  my_ip = ip_address(ip)
  region = 'Unknown'
  for prefix in prefixes:
    if my_ip in ip_network(prefix['ip_prefix']):
      region = prefix['region']
      break
  # output should be something like us-east-1
  print(region)

# simply add your IP address here:
find_aws_region('54.234.204.155')
```

## Using your region to create the allow-list URL

:::note
FedRAMP customers need to open a support ticket to request the relevant IP address ranges.
:::

The URL used to find your range of allow list URLs can be constructed using the region found above and the file format desired.

```
https://files.accessiq.sailpoint.com/network/REGION/FILENAME
```

Where REGION is the region of your SailPoint Identity Security Tenant and FILENAME is one of the three following:

```
source_ips.yaml
source_ips.json
source_ips.txt
```

For example, if a tenant is hosted in the us-east-1 region, to fetch a yaml representation of the IP address range, use the following URL:

```
https://files.accessiq.sailpoint.com/network/us-east-1/source_ips.yaml
```

which will result in a file similar to the following:

```yaml
'region': 'us-east-1'
'source_ips':
  - '44.196.68.227/32'
  - '52.204.100.58/32'
  - '52.205.92.24/32'
  - '52.206.146.115/32'
  - '54.243.179.37/32'
```

Add these IP Address ranges to the allow list on your internal network, for example your firewall or the inbound rules of the internal resource. This permits calls from your SailPoint Identity Security tenant to reach your internal network.

## Limitations

These IP Address ranges can change at any time. The implementation will need to account for this by regularly updating the allow list.

## Troubleshooting

If you are still experiencing connection issues, make sure that the IP addresses for your region are in the allow list on your internal network, not in your tenant.

Also check the [network restriction settings](https://documentation.sailpoint.com/saas/help/access/restrict_access.html) in your tenant. These settings are a different allow list. They control which of your company's IP addresses can access your tenant, so they must include your company's IP addresses.
