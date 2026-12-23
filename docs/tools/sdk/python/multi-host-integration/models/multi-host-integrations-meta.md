# MultiHostIntegrationsMeta

# MultiHostIntegrationsMeta

Information about how the response was built: warnings for optional data that was not available, and fields that were skipped or left out. This is null when there is nothing to report.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**warnings** | [**[]SourceMetaWarningsInner**](source-meta-warnings-inner) | Warnings that tell that optional data was not available, for example that the workgroup name could not be read. | [optional] 
**skipped_fields** | **[]str** | Names of the fields that were skipped because of errors or warnings. | [optional] 
**additional_fields** | **[]str** | Names of the fields that are available with the full detail level but are left out of this (slim) response. | [optional] 
\}

## Example

```python
from sailpoint.multi_host_integration.models.multi_host_integrations_meta import MultiHostIntegrationsMeta

multi_host_integrations_meta = MultiHostIntegrationsMeta(
warnings=[
                    sailpoint.multi_host_integration.models.source_meta_warnings_inner.SourceMeta_warnings_inner(
                        id = 'WORKGROUP_NOT_FOUND', 
                        type = 'GOVERNANCE_GROUP', 
                        status_code = 404, 
                        message = 'The management workgroup was not found.', )
                    ],
skipped_fields=[managementWorkgroup],
additional_fields=[schemas, connectorAttributes]
)

```
[[Back to top]](#) 

