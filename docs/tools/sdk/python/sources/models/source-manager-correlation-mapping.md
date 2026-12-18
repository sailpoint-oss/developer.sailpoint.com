# SourceManagerCorrelationMapping

# SourceManagerCorrelationMapping

Filter object used during manager correlation to match incoming manager values to an existing manager's account/identity. This is null when the source has no manager correlation mapping. 

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**account_attribute_name** | **str** | Name of the attribute to use for manager correlation. The value found on the account attribute will be used to lookup the manager's identity. | [optional] 
**identity_attribute_name** | **str** | Name of the identity attribute to search when trying to find a manager using the value from the accountAttribute. | [optional] 
\}

## Example

```python
from sailpoint.sources.models.source_manager_correlation_mapping import SourceManagerCorrelationMapping

source_manager_correlation_mapping = SourceManagerCorrelationMapping(
account_attribute_name='manager',
identity_attribute_name='manager'
)

```
[[Back to top]](#) 

