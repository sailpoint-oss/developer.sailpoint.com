# ConnectorRuleDraftMetadataApproval

# ConnectorRuleDraftMetadataApproval

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Completed** | Pointer to **NullableTime** | An ISO 8601 UTC timestamp when the approval ended. | [optional] 
**DecidedBy** | Pointer to **NullableString** | Name of the approver who rejected the change. Only set when the status is `APPROVAL_REJECTED`. | [optional] 
**Comments** | Pointer to [**[]ConnectorRuleDraftComment**](connector-rule-draft-comment) | Comments made on the approval, oldest first. | [optional] 

## Methods

### NewConnectorRuleDraftMetadataApproval

`func NewConnectorRuleDraftMetadataApproval() *ConnectorRuleDraftMetadataApproval`

NewConnectorRuleDraftMetadataApproval instantiates a new ConnectorRuleDraftMetadataApproval object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewConnectorRuleDraftMetadataApprovalWithDefaults

`func NewConnectorRuleDraftMetadataApprovalWithDefaults() *ConnectorRuleDraftMetadataApproval`

NewConnectorRuleDraftMetadataApprovalWithDefaults instantiates a new ConnectorRuleDraftMetadataApproval object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetCompleted

`func (o *ConnectorRuleDraftMetadataApproval) GetCompleted() SailPointTime`

GetCompleted returns the Completed field if non-nil, zero value otherwise.

### GetCompletedOk

`func (o *ConnectorRuleDraftMetadataApproval) GetCompletedOk() (*SailPointTime, bool)`

GetCompletedOk returns a tuple with the Completed field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCompleted

`func (o *ConnectorRuleDraftMetadataApproval) SetCompleted(v SailPointTime)`

SetCompleted sets Completed field to given value.

### HasCompleted

`func (o *ConnectorRuleDraftMetadataApproval) HasCompleted() bool`

HasCompleted returns a boolean if a field has been set.

### SetCompletedNil

`func (o *ConnectorRuleDraftMetadataApproval) SetCompletedNil(b bool)`

 SetCompletedNil sets the value for Completed to be an explicit nil

### UnsetCompleted
`func (o *ConnectorRuleDraftMetadataApproval) UnsetCompleted()`

UnsetCompleted ensures that no value is present for Completed, not even an explicit nil
### GetDecidedBy

`func (o *ConnectorRuleDraftMetadataApproval) GetDecidedBy() string`

GetDecidedBy returns the DecidedBy field if non-nil, zero value otherwise.

### GetDecidedByOk

`func (o *ConnectorRuleDraftMetadataApproval) GetDecidedByOk() (*string, bool)`

GetDecidedByOk returns a tuple with the DecidedBy field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDecidedBy

`func (o *ConnectorRuleDraftMetadataApproval) SetDecidedBy(v string)`

SetDecidedBy sets DecidedBy field to given value.

### HasDecidedBy

`func (o *ConnectorRuleDraftMetadataApproval) HasDecidedBy() bool`

HasDecidedBy returns a boolean if a field has been set.

### SetDecidedByNil

`func (o *ConnectorRuleDraftMetadataApproval) SetDecidedByNil(b bool)`

 SetDecidedByNil sets the value for DecidedBy to be an explicit nil

### UnsetDecidedBy
`func (o *ConnectorRuleDraftMetadataApproval) UnsetDecidedBy()`

UnsetDecidedBy ensures that no value is present for DecidedBy, not even an explicit nil
### GetComments

`func (o *ConnectorRuleDraftMetadataApproval) GetComments() []ConnectorRuleDraftComment`

GetComments returns the Comments field if non-nil, zero value otherwise.

### GetCommentsOk

`func (o *ConnectorRuleDraftMetadataApproval) GetCommentsOk() (*[]ConnectorRuleDraftComment, bool)`

GetCommentsOk returns a tuple with the Comments field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetComments

`func (o *ConnectorRuleDraftMetadataApproval) SetComments(v []ConnectorRuleDraftComment)`

SetComments sets Comments field to given value.

### HasComments

`func (o *ConnectorRuleDraftMetadataApproval) HasComments() bool`

HasComments returns a boolean if a field has been set.


