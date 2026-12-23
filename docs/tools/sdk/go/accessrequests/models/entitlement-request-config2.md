# EntitlementRequestConfig2

# EntitlementRequestConfig2

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AllowEntitlementRequest** | Pointer to **bool** | If this is true, users can request entitlements. | [optional] [default to false]
**RequestCommentsRequired** | Pointer to **bool** | If this is true, the requester must add a comment when requesting an entitlement. | [optional] [default to false]
**DeniedCommentsRequired** | Pointer to **bool** | If this is true, the reviewer must add a comment when denying an entitlement request. | [optional] [default to false]
**GrantRequestApprovalSchemes** | Pointer to **NullableString** | Comma-separated list of approval steps for entitlement grant requests, in order. Valid values are `sourceOwner`, `manager`, `entitlementOwner` and `workgroup:<governance group ID>`. An empty value means that no approval is required. | [optional] 
**RevokeRequestApprovalSchemes** | Pointer to **NullableString** | Comma-separated list of approval steps for entitlement revocation requests, in order. Valid values are `sourceOwner`, `manager`, `entitlementOwner` and `workgroup:<governance group ID>`. An empty value means that no approval is required. | [optional] 

## Methods

### NewEntitlementRequestConfig2

`func NewEntitlementRequestConfig2() *EntitlementRequestConfig2`

NewEntitlementRequestConfig2 instantiates a new EntitlementRequestConfig2 object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewEntitlementRequestConfig2WithDefaults

`func NewEntitlementRequestConfig2WithDefaults() *EntitlementRequestConfig2`

NewEntitlementRequestConfig2WithDefaults instantiates a new EntitlementRequestConfig2 object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAllowEntitlementRequest

`func (o *EntitlementRequestConfig2) GetAllowEntitlementRequest() bool`

GetAllowEntitlementRequest returns the AllowEntitlementRequest field if non-nil, zero value otherwise.

### GetAllowEntitlementRequestOk

`func (o *EntitlementRequestConfig2) GetAllowEntitlementRequestOk() (*bool, bool)`

GetAllowEntitlementRequestOk returns a tuple with the AllowEntitlementRequest field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAllowEntitlementRequest

`func (o *EntitlementRequestConfig2) SetAllowEntitlementRequest(v bool)`

SetAllowEntitlementRequest sets AllowEntitlementRequest field to given value.

### HasAllowEntitlementRequest

`func (o *EntitlementRequestConfig2) HasAllowEntitlementRequest() bool`

HasAllowEntitlementRequest returns a boolean if a field has been set.

### GetRequestCommentsRequired

`func (o *EntitlementRequestConfig2) GetRequestCommentsRequired() bool`

GetRequestCommentsRequired returns the RequestCommentsRequired field if non-nil, zero value otherwise.

### GetRequestCommentsRequiredOk

`func (o *EntitlementRequestConfig2) GetRequestCommentsRequiredOk() (*bool, bool)`

GetRequestCommentsRequiredOk returns a tuple with the RequestCommentsRequired field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRequestCommentsRequired

`func (o *EntitlementRequestConfig2) SetRequestCommentsRequired(v bool)`

SetRequestCommentsRequired sets RequestCommentsRequired field to given value.

### HasRequestCommentsRequired

`func (o *EntitlementRequestConfig2) HasRequestCommentsRequired() bool`

HasRequestCommentsRequired returns a boolean if a field has been set.

### GetDeniedCommentsRequired

`func (o *EntitlementRequestConfig2) GetDeniedCommentsRequired() bool`

GetDeniedCommentsRequired returns the DeniedCommentsRequired field if non-nil, zero value otherwise.

### GetDeniedCommentsRequiredOk

`func (o *EntitlementRequestConfig2) GetDeniedCommentsRequiredOk() (*bool, bool)`

GetDeniedCommentsRequiredOk returns a tuple with the DeniedCommentsRequired field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetDeniedCommentsRequired

`func (o *EntitlementRequestConfig2) SetDeniedCommentsRequired(v bool)`

SetDeniedCommentsRequired sets DeniedCommentsRequired field to given value.

### HasDeniedCommentsRequired

`func (o *EntitlementRequestConfig2) HasDeniedCommentsRequired() bool`

HasDeniedCommentsRequired returns a boolean if a field has been set.

### GetGrantRequestApprovalSchemes

`func (o *EntitlementRequestConfig2) GetGrantRequestApprovalSchemes() string`

GetGrantRequestApprovalSchemes returns the GrantRequestApprovalSchemes field if non-nil, zero value otherwise.

### GetGrantRequestApprovalSchemesOk

`func (o *EntitlementRequestConfig2) GetGrantRequestApprovalSchemesOk() (*string, bool)`

GetGrantRequestApprovalSchemesOk returns a tuple with the GrantRequestApprovalSchemes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetGrantRequestApprovalSchemes

`func (o *EntitlementRequestConfig2) SetGrantRequestApprovalSchemes(v string)`

SetGrantRequestApprovalSchemes sets GrantRequestApprovalSchemes field to given value.

### HasGrantRequestApprovalSchemes

`func (o *EntitlementRequestConfig2) HasGrantRequestApprovalSchemes() bool`

HasGrantRequestApprovalSchemes returns a boolean if a field has been set.

### SetGrantRequestApprovalSchemesNil

`func (o *EntitlementRequestConfig2) SetGrantRequestApprovalSchemesNil(b bool)`

 SetGrantRequestApprovalSchemesNil sets the value for GrantRequestApprovalSchemes to be an explicit nil

### UnsetGrantRequestApprovalSchemes
`func (o *EntitlementRequestConfig2) UnsetGrantRequestApprovalSchemes()`

UnsetGrantRequestApprovalSchemes ensures that no value is present for GrantRequestApprovalSchemes, not even an explicit nil
### GetRevokeRequestApprovalSchemes

`func (o *EntitlementRequestConfig2) GetRevokeRequestApprovalSchemes() string`

GetRevokeRequestApprovalSchemes returns the RevokeRequestApprovalSchemes field if non-nil, zero value otherwise.

### GetRevokeRequestApprovalSchemesOk

`func (o *EntitlementRequestConfig2) GetRevokeRequestApprovalSchemesOk() (*string, bool)`

GetRevokeRequestApprovalSchemesOk returns a tuple with the RevokeRequestApprovalSchemes field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetRevokeRequestApprovalSchemes

`func (o *EntitlementRequestConfig2) SetRevokeRequestApprovalSchemes(v string)`

SetRevokeRequestApprovalSchemes sets RevokeRequestApprovalSchemes field to given value.

### HasRevokeRequestApprovalSchemes

`func (o *EntitlementRequestConfig2) HasRevokeRequestApprovalSchemes() bool`

HasRevokeRequestApprovalSchemes returns a boolean if a field has been set.

### SetRevokeRequestApprovalSchemesNil

`func (o *EntitlementRequestConfig2) SetRevokeRequestApprovalSchemesNil(b bool)`

 SetRevokeRequestApprovalSchemesNil sets the value for RevokeRequestApprovalSchemes to be an explicit nil

### UnsetRevokeRequestApprovalSchemes
`func (o *EntitlementRequestConfig2) UnsetRevokeRequestApprovalSchemes()`

UnsetRevokeRequestApprovalSchemes ensures that no value is present for RevokeRequestApprovalSchemes, not even an explicit nil

