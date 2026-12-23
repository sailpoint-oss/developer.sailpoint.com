# ConnectorRuleDraftMetadata

# ConnectorRuleDraftMetadata

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**RequestType** | **string** | Whether the change creates a new rule or updates an existing one. | 
**Status** | **string** | Status of the change. `PENDING_REVIEW` means the rule is being reviewed automatically and has not been sent to approvers yet. `PENDING_APPROVAL` means it is waiting for approvers. `REVIEW_REJECTED` means the automatic review rejected the rule, so it was not sent to approvers. `APPROVAL_REJECTED`, `APPROVAL_CANCELLED` and `APPROVAL_EXPIRED` mean the approval was rejected by an approver, cancelled, or expired before anyone approved it. In those four statuses the change is not applied and does not block the rule: the next create or update of the rule replaces it, and deleting the rule removes it. | 
**AuthorId** | Pointer to **NullableString** | The ID of the identity that submitted the change. | [optional] 
**Created** | **SailPointTime** | An ISO 8601 UTC timestamp when the change was submitted. | 
**Modified** | Pointer to **NullableTime** | An ISO 8601 UTC timestamp when the change was last modified. | [optional] 
**Approval** | Pointer to [**ConnectorRuleDraftMetadataApproval**](connector-rule-draft-metadata-approval) |  | [optional] 

## Methods

### NewConnectorRuleDraftMetadata

`func NewConnectorRuleDraftMetadata(requestType string, status string, created SailPointTime, ) *ConnectorRuleDraftMetadata`

NewConnectorRuleDraftMetadata instantiates a new ConnectorRuleDraftMetadata object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewConnectorRuleDraftMetadataWithDefaults

`func NewConnectorRuleDraftMetadataWithDefaults() *ConnectorRuleDraftMetadata`

NewConnectorRuleDraftMetadataWithDefaults instantiates a new ConnectorRuleDraftMetadata object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetRequestType

`func (o *ConnectorRuleDraftMetadata) GetRequestType() string`

GetRequestType returns the RequestType field if non-nil, zero value otherwise.

### GetRequestTypeOk

`func (o *ConnectorRuleDraftMetadata) GetRequestTypeOk() (*string, bool)`

GetRequestTypeOk returns a tuple with the RequestType field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequestType

`func (o *ConnectorRuleDraftMetadata) SetRequestType(v string)`

SetRequestType sets RequestType field to given value.


### GetStatus

`func (o *ConnectorRuleDraftMetadata) GetStatus() string`

GetStatus returns the Status field if non-nil, zero value otherwise.

### GetStatusOk

`func (o *ConnectorRuleDraftMetadata) GetStatusOk() (*string, bool)`

GetStatusOk returns a tuple with the Status field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStatus

`func (o *ConnectorRuleDraftMetadata) SetStatus(v string)`

SetStatus sets Status field to given value.


### GetAuthorId

`func (o *ConnectorRuleDraftMetadata) GetAuthorId() string`

GetAuthorId returns the AuthorId field if non-nil, zero value otherwise.

### GetAuthorIdOk

`func (o *ConnectorRuleDraftMetadata) GetAuthorIdOk() (*string, bool)`

GetAuthorIdOk returns a tuple with the AuthorId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAuthorId

`func (o *ConnectorRuleDraftMetadata) SetAuthorId(v string)`

SetAuthorId sets AuthorId field to given value.

### HasAuthorId

`func (o *ConnectorRuleDraftMetadata) HasAuthorId() bool`

HasAuthorId returns a boolean if a field has been set.

### SetAuthorIdNil

`func (o *ConnectorRuleDraftMetadata) SetAuthorIdNil(b bool)`

 SetAuthorIdNil sets the value for AuthorId to be an explicit nil

### UnsetAuthorId
`func (o *ConnectorRuleDraftMetadata) UnsetAuthorId()`

UnsetAuthorId ensures that no value is present for AuthorId, not even an explicit nil
### GetCreated

`func (o *ConnectorRuleDraftMetadata) GetCreated() SailPointTime`

GetCreated returns the Created field if non-nil, zero value otherwise.

### GetCreatedOk

`func (o *ConnectorRuleDraftMetadata) GetCreatedOk() (*SailPointTime, bool)`

GetCreatedOk returns a tuple with the Created field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreated

`func (o *ConnectorRuleDraftMetadata) SetCreated(v SailPointTime)`

SetCreated sets Created field to given value.


### GetModified

`func (o *ConnectorRuleDraftMetadata) GetModified() SailPointTime`

GetModified returns the Modified field if non-nil, zero value otherwise.

### GetModifiedOk

`func (o *ConnectorRuleDraftMetadata) GetModifiedOk() (*SailPointTime, bool)`

GetModifiedOk returns a tuple with the Modified field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetModified

`func (o *ConnectorRuleDraftMetadata) SetModified(v SailPointTime)`

SetModified sets Modified field to given value.

### HasModified

`func (o *ConnectorRuleDraftMetadata) HasModified() bool`

HasModified returns a boolean if a field has been set.

### SetModifiedNil

`func (o *ConnectorRuleDraftMetadata) SetModifiedNil(b bool)`

 SetModifiedNil sets the value for Modified to be an explicit nil

### UnsetModified
`func (o *ConnectorRuleDraftMetadata) UnsetModified()`

UnsetModified ensures that no value is present for Modified, not even an explicit nil
### GetApproval

`func (o *ConnectorRuleDraftMetadata) GetApproval() ConnectorRuleDraftMetadataApproval`

GetApproval returns the Approval field if non-nil, zero value otherwise.

### GetApprovalOk

`func (o *ConnectorRuleDraftMetadata) GetApprovalOk() (*ConnectorRuleDraftMetadataApproval, bool)`

GetApprovalOk returns a tuple with the Approval field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetApproval

`func (o *ConnectorRuleDraftMetadata) SetApproval(v ConnectorRuleDraftMetadataApproval)`

SetApproval sets Approval field to given value.

### HasApproval

`func (o *ConnectorRuleDraftMetadata) HasApproval() bool`

HasApproval returns a boolean if a field has been set.


