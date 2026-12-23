# ConnectorCustomizerVersionCreateResponse

# ConnectorCustomizerVersionCreateResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ConnectorCustomizerId** | Pointer to **string** | ID of connector customizer. | [optional] 
**ImageId** | Pointer to **string** | Image ID of the connector customizer version. | [optional] 
**Version** | Pointer to **int64** | Image version of the connector customizer. | [optional] 
**Created** | Pointer to **SailPointTime** | Date-time when the connector customizer version was created. | [optional] 

## Methods

### NewConnectorCustomizerVersionCreateResponse

`func NewConnectorCustomizerVersionCreateResponse() *ConnectorCustomizerVersionCreateResponse`

NewConnectorCustomizerVersionCreateResponse instantiates a new ConnectorCustomizerVersionCreateResponse object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewConnectorCustomizerVersionCreateResponseWithDefaults

`func NewConnectorCustomizerVersionCreateResponseWithDefaults() *ConnectorCustomizerVersionCreateResponse`

NewConnectorCustomizerVersionCreateResponseWithDefaults instantiates a new ConnectorCustomizerVersionCreateResponse object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetConnectorCustomizerId

`func (o *ConnectorCustomizerVersionCreateResponse) GetConnectorCustomizerId() string`

GetConnectorCustomizerId returns the ConnectorCustomizerId field if non-nil, zero value otherwise.

### GetConnectorCustomizerIdOk

`func (o *ConnectorCustomizerVersionCreateResponse) GetConnectorCustomizerIdOk() (*string, bool)`

GetConnectorCustomizerIdOk returns a tuple with the ConnectorCustomizerId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetConnectorCustomizerId

`func (o *ConnectorCustomizerVersionCreateResponse) SetConnectorCustomizerId(v string)`

SetConnectorCustomizerId sets ConnectorCustomizerId field to given value.

### HasConnectorCustomizerId

`func (o *ConnectorCustomizerVersionCreateResponse) HasConnectorCustomizerId() bool`

HasConnectorCustomizerId returns a boolean if a field has been set.

### GetImageId

`func (o *ConnectorCustomizerVersionCreateResponse) GetImageId() string`

GetImageId returns the ImageId field if non-nil, zero value otherwise.

### GetImageIdOk

`func (o *ConnectorCustomizerVersionCreateResponse) GetImageIdOk() (*string, bool)`

GetImageIdOk returns a tuple with the ImageId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetImageId

`func (o *ConnectorCustomizerVersionCreateResponse) SetImageId(v string)`

SetImageId sets ImageId field to given value.

### HasImageId

`func (o *ConnectorCustomizerVersionCreateResponse) HasImageId() bool`

HasImageId returns a boolean if a field has been set.

### GetVersion

`func (o *ConnectorCustomizerVersionCreateResponse) GetVersion() int64`

GetVersion returns the Version field if non-nil, zero value otherwise.

### GetVersionOk

`func (o *ConnectorCustomizerVersionCreateResponse) GetVersionOk() (*int64, bool)`

GetVersionOk returns a tuple with the Version field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetVersion

`func (o *ConnectorCustomizerVersionCreateResponse) SetVersion(v int64)`

SetVersion sets Version field to given value.

### HasVersion

`func (o *ConnectorCustomizerVersionCreateResponse) HasVersion() bool`

HasVersion returns a boolean if a field has been set.

### GetCreated

`func (o *ConnectorCustomizerVersionCreateResponse) GetCreated() SailPointTime`

GetCreated returns the Created field if non-nil, zero value otherwise.

### GetCreatedOk

`func (o *ConnectorCustomizerVersionCreateResponse) GetCreatedOk() (*SailPointTime, bool)`

GetCreatedOk returns a tuple with the Created field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetCreated

`func (o *ConnectorCustomizerVersionCreateResponse) SetCreated(v SailPointTime)`

SetCreated sets Created field to given value.

### HasCreated

`func (o *ConnectorCustomizerVersionCreateResponse) HasCreated() bool`

HasCreated returns a boolean if a field has been set.


