# ConnectorRuleDraftResponse

# ConnectorRuleDraftResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Rule** | [**ConnectorRuleResponse**](connector-rule-response) |  | 
**Draft** | [**ConnectorRuleDraftMetadata**](connector-rule-draft-metadata) |  | 

## Methods

### NewConnectorRuleDraftResponse

`func NewConnectorRuleDraftResponse(rule ConnectorRuleResponse, draft ConnectorRuleDraftMetadata, ) *ConnectorRuleDraftResponse`

NewConnectorRuleDraftResponse instantiates a new ConnectorRuleDraftResponse object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewConnectorRuleDraftResponseWithDefaults

`func NewConnectorRuleDraftResponseWithDefaults() *ConnectorRuleDraftResponse`

NewConnectorRuleDraftResponseWithDefaults instantiates a new ConnectorRuleDraftResponse object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetRule

`func (o *ConnectorRuleDraftResponse) GetRule() ConnectorRuleResponse`

GetRule returns the Rule field if non-nil, zero value otherwise.

### GetRuleOk

`func (o *ConnectorRuleDraftResponse) GetRuleOk() (*ConnectorRuleResponse, bool)`

GetRuleOk returns a tuple with the Rule field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRule

`func (o *ConnectorRuleDraftResponse) SetRule(v ConnectorRuleResponse)`

SetRule sets Rule field to given value.


### GetDraft

`func (o *ConnectorRuleDraftResponse) GetDraft() ConnectorRuleDraftMetadata`

GetDraft returns the Draft field if non-nil, zero value otherwise.

### GetDraftOk

`func (o *ConnectorRuleDraftResponse) GetDraftOk() (*ConnectorRuleDraftMetadata, bool)`

GetDraftOk returns a tuple with the Draft field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDraft

`func (o *ConnectorRuleDraftResponse) SetDraft(v ConnectorRuleDraftMetadata)`

SetDraft sets Draft field to given value.



