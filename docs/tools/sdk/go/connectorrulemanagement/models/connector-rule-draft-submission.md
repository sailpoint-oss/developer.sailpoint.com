# ConnectorRuleDraftSubmission

# ConnectorRuleDraftSubmission

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Id** | **string** | The ID of the connector rule. For a new rule, this is the ID the rule has once the change is approved. Use it to get the pending change. | 
**Status** | **string** | Status of the submitted change. `PENDING_REVIEW` means the rule is being reviewed automatically and has not been sent to approvers yet. `PENDING_APPROVAL` means it is waiting for approvers. | 

## Methods

### NewConnectorRuleDraftSubmission

`func NewConnectorRuleDraftSubmission(id string, status string, ) *ConnectorRuleDraftSubmission`

NewConnectorRuleDraftSubmission instantiates a new ConnectorRuleDraftSubmission object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewConnectorRuleDraftSubmissionWithDefaults

`func NewConnectorRuleDraftSubmissionWithDefaults() *ConnectorRuleDraftSubmission`

NewConnectorRuleDraftSubmissionWithDefaults instantiates a new ConnectorRuleDraftSubmission object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetId

`func (o *ConnectorRuleDraftSubmission) GetId() string`

GetId returns the Id field if non-nil, zero value otherwise.

### GetIdOk

`func (o *ConnectorRuleDraftSubmission) GetIdOk() (*string, bool)`

GetIdOk returns a tuple with the Id field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetId

`func (o *ConnectorRuleDraftSubmission) SetId(v string)`

SetId sets Id field to given value.


### GetStatus

`func (o *ConnectorRuleDraftSubmission) GetStatus() string`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *ConnectorRuleDraftSubmission) GetStatusOk() (*string, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *ConnectorRuleDraftSubmission) SetStatus(v string)`

SetStatus sets Status field to given value.



