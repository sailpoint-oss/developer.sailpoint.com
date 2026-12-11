# MultiHostIntegrationsCreateCluster

# MultiHostIntegrationsCreateCluster

Reference to the source's associated cluster.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**type** | **str** | Type of object being referenced. Accepts `CLUSTER` or the cluster's own type as returned by the managed clusters API, for example `idn` or `standard`. | [required]
**id** | **str** | Cluster ID. | [required]
**name** | **str** | Cluster's human-readable display name. | [required]
\}

## Example

```python
from sailpoint.multi_host_integration.models.multi_host_integrations_create_cluster import MultiHostIntegrationsCreateCluster

multi_host_integrations_create_cluster = MultiHostIntegrationsCreateCluster(
type='CLUSTER',
id='2c9180866166b5b0016167c32ef31a66',
name='Corporate Cluster'
)

```
[[Back to top]](#) 

