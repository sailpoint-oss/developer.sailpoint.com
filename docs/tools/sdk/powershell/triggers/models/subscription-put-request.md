# SubscriptionPutRequest

# SubscriptionPutRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Name** | **String** | Subscription name. | [optional] 
**Description** | **String** | Subscription description. | [optional] 
**TriggerId** | **String** | ID of the trigger that the subscription is for. It is required, and it must be the same as the trigger ID of the existing subscription, because the trigger of a subscription cannot be changed. | [required]
**Type** | **SubscriptionType** |  | [required]
**ResponseDeadline** | **String** | Deadline for completing REQUEST_RESPONSE trigger invocation, represented in ISO-8601 duration format. | [optional] [default to "PT1H"]
**HttpConfig** | [**HttpConfig**](http-config) |  | [optional] 
**EventBridgeConfig** | [**EventBridgeConfig**](event-bridge-config) |  | [optional] 
**Enabled** | **Boolean** | Whether subscription should receive real-time trigger invocations or not.  Test trigger invocations are always enabled regardless of this option. | [optional] [default to $true]
**VarFilter** | **String** | JSONPath filter to conditionally invoke trigger when expression evaluates to true. | [optional] 

## Examples

- Prepare the resource
```powershell
$SubscriptionPutRequest = Initialize-SubscriptionPutRequest  -Name Access request subscription `
 -Description Access requested to site xyz `
 -TriggerId idn:access-request-post-approval `
 -Type null `
 -ResponseDeadline PT1H `
 -HttpConfig null `
 -EventBridgeConfig null `
 -Enabled true `
 -VarFilter $[?($.identityId == "201327fda1c44704ac01181e963d463c")]
```

- Convert the resource to JSON
```powershell
$SubscriptionPutRequest | ConvertTo-JSON
```


[[Back to top]](#) 

