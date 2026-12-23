# ListOwnershipCorrelationConfigsV1200Response

# ListOwnershipCorrelationConfigsV1200Response


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**configs** | [**[]CorrelationConfig**](correlation-config) | The correlation configs of the source resource. | [required]
\}

## Example

```python
from sailpoint.machine_identities.models.list_ownership_correlation_configs_v1200_response import ListOwnershipCorrelationConfigsV1200Response

list_ownership_correlation_configs_v1200_response = ListOwnershipCorrelationConfigsV1200Response(
configs=[
                    sailpoint.machine_identities.models.correlation_config.Correlation Config(
                        id = 'f5dd23fe-3414-42b7-bb1c-869400ad7a10', 
                        source_id = '2c9180835d191a86015d28455b4a2329', 
                        resource_id = 'aws:iam-role', 
                        type = 'OWNER_PRIMARY', 
                        attributes = {"syncPrimaryToMachineAccounts":true}, 
                        rules = [
                            sailpoint.machine_identities.models.correlation_rule.Correlation Rule(
                                id = '9c1f0b6a-2f2e-4a2b-8b7c-1a2b3c4d5e6f', 
                                priority = 1, 
                                default_rule = False, 
                                rule_type = 'IDENTITY', 
                                rule_action = sailpoint.machine_identities.models.correlation_rule_action.Correlation Rule Action(
                                    type = 'IDENTITY', 
                                    payload = {"identityId":"2c9180858082150f0180893dbaf44201"}, ), 
                                condition_expressions = [
                                    sailpoint.machine_identities.models.correlation_condition.Correlation Condition(
                                        id = '1b2c3d4e-5f60-4a7b-8c9d-0e1f2a3b4c5d', 
                                        left_attribute_name = 'manager', 
                                        operator_type = 'EQUALS', 
                                        right_attribute_name = 'owner', 
                                        transform = 'toUpper', 
                                        ordinal = 0, )
                                    ], )
                            ], 
                        created = '2015-05-28T14:07:17Z', 
                        modified = '2015-05-28T14:07:17Z', )
                    ]
)

```
[[Back to top]](#) 

