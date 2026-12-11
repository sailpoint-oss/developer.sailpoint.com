# MultiHostIntegrationsCreateCluster

# MultiHostIntegrationsCreateCluster

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Type** | **String** | Type of object being referenced. Accepts `CLUSTER` or the cluster's own type as returned by the managed clusters API, for example `idn` or `standard`. | [required]
**Id** | **String** | Cluster ID. | [required]
**Name** | **String** | Cluster's human-readable display name. | [required]

## Examples

- Prepare the resource
```powershell
$MultiHostIntegrationsCreateCluster = Initialize-MultiHostIntegrationsCreateCluster  -Type CLUSTER `
 -Id 2c9180866166b5b0016167c32ef31a66 `
 -Name Corporate Cluster
```

- Convert the resource to JSON
```powershell
$MultiHostIntegrationsCreateCluster | ConvertTo-JSON
```


[[Back to top]](#) 

