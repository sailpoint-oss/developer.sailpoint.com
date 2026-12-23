# Java docs

This is the reference for the Java classes and methods you can use in SailPoint Identity Security rules. It's generated from the [rule Javadoc](https://developer.sailpoint.com/rule-java-docs/).

## connector.common

### Class JsonUtil

```java
public class JsonUtil extends Object
```

#### Constructors

##### JsonUtil

```java
public JsonUtil()
```

#### Methods

##### toJson

```java
public static String toJson(Object source)
```

##### parseJson

```java
public static Object parseJson(String source)
```

##### parseJson

```java
public static Object parseJson(String source, Class<?> targetClass)
```

##### toMap

```java
public static Map<String,Object> toMap(String source)
```

##### toList

```java
public static List<Object> toList(String jsonArraySource)
```

##### get

```java
public static Object get(String source, String key)
```

##### get

```java
public static Map<String,Object> get(String source, Collection<String> keys)
```

##### getAsString

```java
public static String getAsString(String source, String key)
```

##### getAsNumber

```java
public static Number getAsNumber(String source, String key)
```

##### getAsList

```java
public static List<Object> getAsList(String source, String key)
```

##### getAsBoolean

```java
public static Boolean getAsBoolean(String source, String key)
```

##### containsKey

```java
public static boolean containsKey(String source, String key)
```

##### isEmpty

```java
public static boolean isEmpty(String source, String key)
```

##### length

```java
public static int length(String source)
```

##### remove

```java
public static String remove(String target, String key)
```

##### put

```java
public static String put(String target, String key, Object value)
```

##### toStringOrJson

```java
public static String toStringOrJson(Object object) throws Exception
```

**Throws:**

- `Exception`

##### render

```java
@Deprecated public static String render(Object o) throws Exception
```

**Throws:**

- `Exception`

##### parse

```java
@Deprecated public static Object parse(String json) throws Exception
```

**Throws:**

- `Exception`

### Class JsonUtil.JsonParser

```java
public static class JsonUtil.JsonParser extends Object
```

**Enclosing class:**

- JsonUtil

#### Constructors

##### JsonParser

```java
public JsonParser()
```

#### Methods

##### toJson

```java
public String toJson(Object source)
```

##### parseJson

```java
public Object parseJson(String source)
```

##### parseJson

```java
public Object parseJson(String source, Class<?> targetClass)
```

##### toMap

```java
public Map<String,Object> toMap(String source)
```

##### toList

```java
public List<Object> toList(String jsonArraySource)
```

##### get

```java
public Object get(String source, String key)
```

##### get

```java
public Map<String,Object> get(String source, Collection<String> keys)
```

##### getAsString

```java
public String getAsString(String source, String key)
```

##### getAsNumber

```java
public Number getAsNumber(String source, String key)
```

##### getAsList

```java
public List<Object> getAsList(String source, String key)
```

##### getAsBoolean

```java
public Boolean getAsBoolean(String source, String key)
```

##### containsKey

```java
public boolean containsKey(String source, String key)
```

##### isEmpty

```java
public boolean isEmpty(String source, String key)
```

##### length

```java
public int length(String source)
```

##### remove

```java
public String remove(String target, String key)
```

##### put

```java
public String put(String target, String key, Object value)
```

### Class JsonUtil.JsonParserBuilder

```java
public static class JsonUtil.JsonParserBuilder extends Object
```

**Enclosing class:**

- JsonUtil

#### Methods

##### defaultJsonParser

```java
public static JsonUtil.JsonParser defaultJsonParser()
```

##### custom

```java
public static JsonUtil.JsonParserBuilder custom()
```

##### serializeNulls

```java
public JsonUtil.JsonParserBuilder serializeNulls()
```

##### disableHtmlEscaping

```java
public JsonUtil.JsonParserBuilder disableHtmlEscaping()
```

##### create

```java
public JsonUtil.JsonParser create()
```

### Class Util

```java
public class Util extends Object
```

#### Constructors

##### Util

```java
public Util()
```

#### Methods

##### uuid

```java
public static String uuid()
```

##### partition

```java
public static <T> List<List<T>> partition(Collection<T> members, int maxSize)
```

##### capitalize

```java
public static String capitalize(String str)
```

Capitalize the first character of a string.

##### atoi

```java
public static int atoi(String a)
```

Convert a String value into a primitive integer value.

##### atoi

```java
public static int atoi(String a, int def)
```

Convert a String value into a primitive integer value. If the string is invalid, the value of the "def" argument is returned.

##### otoi

```java
public static int otoi(Object o)
```

Convert an object to a Integer.

##### atol

```java
public static long atol(String a)
```

Convert a string to a long.

##### itoa

```java
public static String itoa(int i)
```

Convert an integer to a string.

##### ltoa

```java
public static String ltoa(long l)
```

Convert a long to a string.

##### ftoa

```java
public static String ftoa(float f)
```

Convert a float to a string.

##### dtoa

```java
public static String dtoa(double d)
```

Convert a double to a string.

##### otob

```java
public static boolean otob(Object o)
```

Convert an object to a boolean.

##### otos

```java
public static String otos(Object o)
```

Convert an object to its string representation. This will convert Lists and Collections to comma-separated lists. Any other object is simply returned as its toString() representation.

**Parameters:**

- `o` - The object to convert to a string.

**Returns:**

- The string representation of the given object, or null if the given object is null.

##### otol

```java
public static List<String> otol(Object o)
```

Convert an object to a List of Strings. This is useful when contending with arguments that may be coming in as CSVs or as Lists.

**Parameters:**

- `o` - Either a List or a CSV list

**Returns:**

- A new List containing all the elements in the specified object. Note that if the specified object is a List this method returns a new List containing all the elements of the one that was passed in.

##### otom

```java
public static Map<String,Object> otom(Object o)
```

Convert an object to a Map.

##### otolForNonCSVList

```java
public static List<String> otolForNonCSVList(Object o)
```

##### getValueFromMap

```java
public static Object getValueFromMap(Map map, String name)
```

##### csvToList

```java
public static List<String> csvToList(String src)
```

##### csvToList

```java
public static List<String> csvToList(String src, String delimiter)
```

##### escapeMetaCharacters

```java
public static String escapeMetaCharacters(String inputString)
```

Escapes the following metaCharacters String[] metaCharacters = new String[]{"\\", "^", "$", "{", "}", "[", "]", "(", ")", ".", "*", "+", "?", "|", "<", ">", "-", "&", "%"};

##### listToCsv

```java
public static String listToCsv(List list)
```

##### listToCsv

```java
public static String listToCsv(List list, boolean filterEmpty)
```

##### setToCsv

```java
public static String setToCsv(Set<?> set)
```

##### listToQuotedCsv

```java
public static String listToQuotedCsv(List list, Character quoteChar, boolean filterEmpty)
```

##### listToQuotedCsv

```java
public static String listToQuotedCsv(List list, Character quoteChar, boolean filterEmpty, boolean conditionallyQuote)
```

##### listToQuotedCsv

```java
public static String listToQuotedCsv(List list, Character quoteChar, boolean filterEmpty, boolean conditionallyQuote, boolean conditionallyAddSpace)
```

##### size

```java
public static int size(Collection c)
```

Return the size of the given collection.

**Parameters:**

- `c` - The possibly-null collection to get the size of.

##### isNullOrEmpty

```java
public static boolean isNullOrEmpty(String str)
```

##### isNotNullOrEmpty

```java
public static boolean isNotNullOrEmpty(String str)
```

##### isEmpty

```java
public static boolean isEmpty(Collection collection)
```

##### isEmpty

```java
public static boolean isEmpty(Iterator i)
```

Return true if the specified Iterator is empty.

**Parameters:**

- `i` - Iterator being checked

**Returns:**

- true of the given Iterator is empty

##### isEmpty

```java
public static boolean isEmpty(Object[] args)
```

##### isEmpty

```java
public static boolean isEmpty(Map map)
```

##### isEmpty

```java
public static boolean isEmpty(String src)
```

##### isNothing

```java
public static boolean isNothing(String str)
```

##### isInt

```java
public static boolean isInt(String str)
```

##### asList

```java
public static List asList(Object o)
```

Return a List with the given object. If the object is a List, it is returned. If the object is a collection, a List with all of the elements of the collection is returned. If the object is a non-collection, a new List containing the given object is returned. If the object is null, null is returned.

**Parameters:**

- `o` - The object to return as a list.

##### getString

```java
public static String getString(String s)
```

##### getString

```java
public static String getString(Map map, String name)
```

##### convertStringToList

```java
public static List<String> convertStringToList(String value, String delimiter)
```

##### stringToList

```java
public static List stringToList(String value)
```

##### convertStringToSet

```java
public static Set<String> convertStringToSet(String value, String delimiter)
```

##### replaceCharacter

```java
public static String replaceCharacter(String toReplace, String replaceWith, String str)
```

##### readFile

```java
public static List<String[]> readFile(String fileNameWithPath, String delimiter, boolean skipHeaderOnFirstLine) throws Exception
```

**Throws:**

- `Exception`

##### isBooleanOrNumberOrList

```java
public static boolean isBooleanOrNumberOrList(Object attributeValue)
```

##### quoteSQLPassword

```java
public static String quoteSQLPassword(String passwordToQuote)
```

##### quoteNameSQLObject

```java
public static String quoteNameSQLObject(String sqlParam)
```

##### iterate

```java
public static <T> Iterable<T> iterate(Iterable<T> iterable)
```

##### safeIterable

```java
public static <T> Iterable<T> safeIterable(Iterable<T> iterable)
```

##### stackToString

```java
public static String stackToString(Throwable th)
```

##### atob

```java
public static boolean atob(String a)
```

Convert a string to a boolean.

##### listToMap

```java
public static Map listToMap(List<String> listOfValues)
```

##### isAnyNullOrEmpty

```java
public static boolean isAnyNullOrEmpty(String... vals)
```

##### get

```java
public static Object get(Map map, String name)
```

##### getInt

```java
public static int getInt(Map map, String name)
```

##### getBoolean

```java
public static boolean getBoolean(Map map, String name)
```

##### trimWhitespace

```java
public static String trimWhitespace(String src)
```

##### nullSafeCaseInsensitiveEq

```java
public static boolean nullSafeCaseInsensitiveEq(String o1, String o2)
```

This method performs a null-safe equality comparison between the two strings. This will return true if both objects are null and nullsEq is true. Empty or "null" strings will be converted to null before checking if emptyStringToNull is true.

##### nullSafeCompareTo

```java
public static <T extends Comparable> int nullSafeCompareTo(T o1, T o2)
```

Return the compareTo() value for two objects that may be null. Nulls are considered equal, and null is greater than non-null.

##### getHostName

```java
public static String getHostName()
```

##### nullSafeEq

```java
public static boolean nullSafeEq(String s1, String s2, boolean nullsEq)
```

##### nullSafeEq

```java
public static boolean nullSafeEq(String s1, String s2)
```

##### nullSafeContains

```java
public static boolean nullSafeContains(List list, Object o)
```

Check a list for the given object, checking for null on the list.

**Parameters:**

- `list` -
- `o` -

**Returns:**

- true if value is found in the list

##### nullSafeEq

```java
public static boolean nullSafeEq(Object o1, Object o2)
```

This method performs a null-safe equality comparison between the two given objects. If both objects are null, this returns false.

**Parameters:**

- `o1` - The first object to compare.
- `o2` - The second object to compare.

**Returns:**

- True if both objects are non-null and equal.

##### nullSafeEq

```java
public static boolean nullSafeEq(Object o1, Object o2, boolean nullsEq)
```

This method performs a null-safe equality comparison between the two given objects. This will return true if both objects are null and nullsEq is true.

**Parameters:**

- `o1` - The first object to compare.
- `o2` - The second object to compare.
- `nullsEq` - Whether two null objects should be considered equal.

**Returns:**

- True if both objects equal, or both objects are null and nullsEq is true.

##### nullSafeEq

```java
public static boolean nullSafeEq(Object o1, Object o2, boolean nullsEq, boolean emptyStringToNull)
```

This method performs a null-safe equality comparison between the two given objects. This will return true if both objects are null and nullsEq is true. Empty or "null" strings will be converted to null before checking if emptyStringToNull is true.

##### getDate

```java
public static Date getDate(Object o)
```

##### dateToString

```java
public static String dateToString(Date src)
```

##### dateToString

```java
public static String dateToString(Date src, String format)
```

##### dateToString

```java
public static String dateToString(Date src, String format, TimeZone tz)
```

##### stringToDate

```java
public static Date stringToDate(String src) throws ParseException
```

**Throws:**

- `ParseException`

##### computeDifferenceMilli

```java
public static long computeDifferenceMilli(Date start, Date end) throws Exception
```

**Throws:**

- `Exception`

##### computeDifference

```java
public static String computeDifference(Date start, Date end) throws Exception
```

**Throws:**

- `Exception`

##### isIdentityNow

```java
public static boolean isIdentityNow()
```

##### expandVariables

```java
public static String expandVariables(String src, Map<String,Object> variables)
```

##### removeDuplicates

```java
public static <T> void removeDuplicates(List<T> list)
```

##### filterNulls

```java
public static <T> List<T> filterNulls(List<T> src)
```

Remove nulls from a list. Added as a temporary kludge for some obscure Hibernate crap that adds phantom null's to Lists under some conditions. Do not collapse empty lists to null, some object constructors set the list before they begin populating it. This obviously still has the potental for nulls, but at least Hibernate doesn't appear to follow that pattern.

##### getJarDetails

```java
public static Map<String,String> getJarDetails(String jarClass, List<String> attributes) throws Exception
```

**Throws:**

- `Exception`

##### arrayToList

```java
public static <T> List<T> arrayToList(T[] array)
```

Given an array, returns a list.

**Parameters:**

- `array` - Array to copy to a list

**Returns:**

- New List, empty list if array is null.

##### isEmpty

```java
public static boolean isEmpty(int[] args)
```

##### escapeXmlSpecialChar

```java
public static String escapeXmlSpecialChar(String inputString)
```

##### getTimeDiff

```java
public static long getTimeDiff(Instant start)
```

## sailpoint.api

### Class SailPointContext

```java
public class SailPointContext extends Object
```

A context object class used to query for data This class is for old rules using SailPointContext. Any new rules submitted using the following methods will be blocked and asked to migrate to the replacement methods available in IDNRuleUtil These methods allow you to pass a class name to query on. The two classes supported are `Identity.class` and `Link.class`

#### Constructors

##### SailPointContext

```java
public SailPointContext()
```

#### Methods

##### countObjects

```java
public int countObjects(Class className, QueryOptions queryOptions) throws sailpoint.tools.GeneralException
```

Query the context to get the number of objects for the given query

**Parameters:**

- `className` - Identity or Link class
- `queryOptions` - options to filter results

**Returns:**

- the number of objects found

**Throws:**

- `sailpoint.tools.GeneralException`

##### getObjects

```java
public <T> List<T> getObjects(Class className, QueryOptions queryOptions)
```

Query the context to get a list of objects for the given query

**Parameters:**

- `className` - Identity or Link class
- `queryOptions` - options to filter results

**Returns:**

- the list of objects found

##### search

```java
public Iterator<Object[]> search(Class className, QueryOptions queryOptions, String attributes)
```

Query the context to get a list of results only including the attributes provided that match the given query

**Parameters:**

- `className` - Identity or Link class
- `queryOptions` - options to filter results
- `attributes` - the attributes to return

##### search

```java
public <T> Iterator<T> search(Class className, QueryOptions queryOptions) throws sailpoint.tools.GeneralException
```

Query the context to get a list of results that match the given query

**Parameters:**

- `className` - Identity or Link class
- `queryOptions` - options to filter results

**Returns:**

- the results of the query

**Throws:**

- `sailpoint.tools.GeneralException`

##### getObjectByName

```java
public <T> Object getObjectByName(Class className, String name)
```

Query the context to get an object by name

**Parameters:**

- `className` - Identity or Link class
- `name` - the name of the object to fetch

**Returns:**

- the result of the query

##### getUniqueObject

```java
public <T> Object getUniqueObject(Class className, Filter... filters)
```

Query the context to get a unique object with filters

**Parameters:**

- `className` - Identity or Link class
- `filters` - options to filter by

**Returns:**

- the result of the query

##### getObjectById

```java
public Identity getObjectById(Class<Identity> identityClass, String id) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### getObject

```java
public sailpoint.object.ObjectConfig getObject(Class className, String identity) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

## sailpoint.connector

### Class DelimitedFileConnector

```java
public class DelimitedFileConnector extends Object
```

#### Constructors

##### DelimitedFileConnector

```java
public DelimitedFileConnector()
```

#### Methods

##### defaultBuildMap

```java
public static Map<String,Object> defaultBuildMap(List<String> cols, List<String> record)
```

Static method that takes an ordered list of columns names and a parsed record broken up into ordered tokens. This method will trim whitespace values from the front and back of the keys and values as they are put into the map.

This method is typically the first method that is called in a buildMap rule to build a base map that can then be altered to suite a customers needs.

Each call to the build map rule is handed several things including 'cols' and 'record' attributes. The cols attribute specifies an ordered list of strings that define the column names either fined on the application or by inspecting the header of the file. The record attribute is also a list of strings in order as they were parsed from the file.

```java
     // Here is an example of how it might be used in a buildmap
     // rule
     Map defaultMap = DelimitedFileConnector.defaultBuildMap(cols,record);
     // make your customizations/transformations
     return defaultMap;
```

**Since:**

- 1.5

##### defaultBuildMap

```java
public static Map<String,Object> defaultBuildMap(List<String> cols, List<String> record, boolean trimValues)
```

This method is the same as defaultBuildMap(List, List) but allows control over if the values should be trimmed with the last parameter.

**See Also:**

- `defaultBuildMap(List, List)`

### Class JDBCConnector

```java
public class JDBCConnector extends Object
```

A connector that can be used to read data from JDBC enabled database engines.

For each row in the ResultSet that the configured SQL returns, the connector calls a JDBC BuildMap rule to transform the row into a Map object. The BuildMap rule is where all of the per-row transformations take place. The default static method `buildMapFromResultSet(ResultSet)` can be called from the rule to transform the row into a Map.

Once each row has been transformed into a Map object it is then transformed to a ResourceObject which is used to represent each unique account or group in the data source.

```java
     // Example JDBC BuildMap rule
     import sailpoint.connector.JDBCConnector;

     Map map = JDBCConnector.buildMapFromResultSet(result);
     // make your customizations/transformations
     return map;
```

**See Also:**

- `buildMapFromResultSet(ResultSet)`

#### Methods

##### buildMapFromResultSet

```java
@Deprecated public static Map<String,Object> buildMapFromResultSet(ResultSet result, Schema schema) throws sailpoint.connector.ConnectorException
```

This method is typically called from a buildMap rule as the first thing in the rule to build a Map object to prevent each implementation from having to do this same bit of conversion.

The schema argument can be null and is not used. It is allowed here for historical purposes only.

**Parameters:**

- `result` - the ResultSet for the current row, passed to the BuildMap rule as `result`
- `schema` - not used, can be null

**Returns:**

- Map representing the ResultSet or null if there are no columns with values in the result.

**Throws:**

- `sailpoint.connector.ConnectorException` - if the ResultSet cannot be read

**Since:**

- 2.0

**See Also:**

- [`ResultSetMetaData`](https://docs.oracle.com/javase/8/docs/api/java/sql/ResultSetMetaData.html)
- `buildMapFromResultSet(ResultSet)`

##### buildMapFromResultSet

```java
public static Map<String,Object> buildMapFromResultSet(ResultSet result) throws sailpoint.connector.ConnectorException
```

Given a ResultSet, for each of the column names put a new key/value pair into the map that represents the result set column value.

There will be a key for each of the values selected in the SQL. This code builds the column names using the ResultSet's meta-data object (ResultSetMetaData). Columns with a null value are left out of the map. BigDecimal and Float values are converted to String.

This method is typically the first method that is called in a buildMap rule to build a base map that can then be altered to suit a customer's needs.

Each call to the JDBC build map rule is handed several things including an attribute named 'result' that represents the JDBC ResultSet for each row returned from the SQL query.

```java
     // Here is an example of how it might be used in a buildmap
     // rule
     Map defaultMap = JDBCConnector.buildMapFromResultSet(result);
     // make your customizations/transformations

     return defaultMap;
```

**Parameters:**

- `result` - the ResultSet for the current row, passed to the BuildMap rule as `result`

**Returns:**

- Map representing the ResultSet or null if there are no columns with values in the result.

**Throws:**

- `sailpoint.connector.ConnectorException` - if the ResultSet cannot be read

**Since:**

- 1.5

**See Also:**

- [`ResultSetMetaData`](https://docs.oracle.com/javase/8/docs/api/java/sql/ResultSetMetaData.html)

### Interface Connector

```java
public interface Connector
```

The Connector interface lets the platform authenticate to and read data from enterprise applications such as LDAP, JDBC or SAP.

Connectors return ResourceObjects to represent application objects. All ResourceObjects have a type that is either account or group. The definition of the object attributes is held by a Schema object.

Rules use the constants on this interface. For example, a JDBC BuildMap rule can compare the schema's object type with `TYPE_ACCOUNT` or `TYPE_GROUP`, and can set `ATT_IIQ_DISABLED` to mark an account as disabled.

```java
     // Example JDBC BuildMap rule
     import sailpoint.connector.Connector;
     import sailpoint.connector.JDBCConnector;

     Map map = JDBCConnector.buildMapFromResultSet(result);
     if (Connector.TYPE_ACCOUNT.equals(schema.getObjectType())) {
         map.put(Connector.ATT_IIQ_DISABLED, "inactive".equals(map.get("status")));
     }
     return map;
```

**See Also:**

- `JDBCConnector`
- `ResourceObject`
- `Schema`

#### Fields

##### TYPE_ACCOUNT

```java
static final String TYPE_ACCOUNT
```

The objectType value used for asking connector for account objects.

Typically these would be "users" of the application.

##### TYPE_GROUP

```java
static final String TYPE_GROUP
```

The objectType value used for asking connector for group objects.

##### TYPE_RESOURCE

```java
static final String TYPE_RESOURCE
```

The objectType representing systems that are managed by this application. Typically used only for applications that communicate with provisioning systems.

##### ATT_IIQ_DISABLED

```java
static final String ATT_IIQ_DISABLED
```

Special built-in attribute that indicates that an account is disabled.

##### ATT_IIQ_LOCKED

```java
static final String ATT_IIQ_LOCKED
```

Special built-in attribute that indicates that an account is locked.

##### ATTR_GROUPS

```java
static final String ATTR_GROUPS
```

The name of the attribute used to define a list of group names assigned to an application object.

## sailpoint.connector.util

### Class JDBCUtil

```java
public class JDBCUtil extends Object
```

#### Fields

##### ORACLE_CLOB_HANDLER

```java
public static String ORACLE_CLOB_HANDLER
```

#### Constructors

##### JDBCUtil

```java
public JDBCUtil()
```

#### Methods

##### escapeSpecialCharacter

```java
public static String escapeSpecialCharacter(String name, JDBCUtil.ConnectorType type)
```

##### getConnection

```java
public static Connection getConnection(Map args) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### getConnection

```java
public static Connection getConnection(String driverClass, String driverPrefix, String url, String user, String password, Properties props) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### getConnection

```java
public static Connection getConnection(String driverClass, String driverPrefix, String url, String user, String password) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### closeConnection

```java
public static void closeConnection(Connection con)
```

##### closeStatement

```java
public static void closeStatement(Statement stmt)
```

##### closeResult

```java
public static void closeResult(ResultSet res)
```

##### useQuoteForScripts

```java
public static String useQuoteForScripts(String val, String quoteForCaseInsensitveDatabase, String quoteForCaseSensitiveDatabase, boolean caseSensitive)
```

##### escapeSpecialCharactor

```java
public static String escapeSpecialCharactor(String name, JDBCUtil.ConnectorType type)
```

##### initializeSession

```java
public static void initializeSession(Connection connection, int userId, int responsibilityID, int applicationID) throws Exception
```

**Throws:**

- `Exception`

##### getOracleDBVersionDetails

```java
public static String getOracleDBVersionDetails(Connection connection, String applicationName, String applicationType) throws Throwable
```

**Throws:**

- `Throwable`

##### getOracleDBTimeZoneDetails

```java
public static String getOracleDBTimeZoneDetails(Connection connection, String applicationName, String applicationType) throws Throwable
```

**Throws:**

- `Throwable`

### Enum JDBCUtil.ConnectorType

```java
public static enum JDBCUtil.ConnectorType extends Enum<JDBCUtil.ConnectorType>
```

**All Implemented Interfaces:**

- `Serializable`, `Comparable<JDBCUtil.ConnectorType>`

#### Methods

##### values

```java
public static JDBCUtil.ConnectorType[] values()
```

Returns an array containing the constants of this enum type, in the order they are declared.

**Returns:**

- an array containing the constants of this enum type, in the order they are declared

##### valueOf

```java
public static JDBCUtil.ConnectorType valueOf(String name)
```

Returns the enum constant of this type with the specified name. The string must match _exactly_ an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters:**

- `name` - the name of the enum constant to be returned.

**Returns:**

- the enum constant with the specified name

**Throws:**

- `IllegalArgumentException` - if this enum type has no constant with the specified name
- `NullPointerException` - if the argument is null

## sailpoint.connector.webservices

### Class Endpoint

```java
public class Endpoint extends Object
```

#### Constructors

##### Endpoint

```java
public Endpoint()
```

#### Methods

##### getAfterRule

```java
public String getAfterRule()
```

Use this method to get the name of the rule to run after the webservice request completes.

##### getBeforeRule

```java
public String getBeforeRule()
```

Use this method to get the name of the rule to run before the webservice request completes

##### setContextUrl

```java
public void setContextUrl(String value)
```

Use this method to set the context url for the particular operation (create user, update user, account aggregation, etc...)

**Parameters:**

- `value` - the name of the context url

##### getContextUrl

```java
public String getContextUrl()
```

Use this method to get the context url for the particular operation (create user, update user, account aggregation, etc...)

##### setHttpMethodType

```java
public void setHttpMethodType(String value)
```

Use this method to set the http method type (put, post, get, patch, delete) for the particular operation (create user, update user, account aggregation, etc...)

**Parameters:**

- `value` - the name of the http method type [get, post, put, patch, delete]

##### getHttpMethodType

```java
public String getHttpMethodType()
```

Use this method to get the http method type (put, post, get, patch, delete) for the particular operation (create user, update user, account aggregation, etc...)

##### setOperationType

```java
public void setOperationType(String value)
```

Use this method to set the operation type (Account Aggregation, Group Aggregation, Create Account, etc...) for the particular operation record (create user, update user, account aggregation, etc...)

**Parameters:**

- `value` - the name of the operation type

##### getOperationType

```java
public String getOperationType()
```

Use this method to get the operation type (Account Aggregation, Group Aggregation, Create Account, etc...) for the particular operation record (create user, update user, account aggregation, etc...)

##### setRootPath

```java
public void setRootPath(String value)
```

Use this method to set the root of the JSON response returned from the managed source for the particular operation (create user, update user, account aggregation, etc...)

Example root path for the json below: `$.results`

```java
     {
         "results": [
         {
             "id": "12345",
             "name": "John Doe"
             "email": "john.doe@sailpoint.com"
         },
         {
             "id": "54321",
             "name": "Jane Doe",
             "email": "jane.doe@sailpoint.com"
         }
         ]
     }
```

**Parameters:**

- `value` - the name of the root of the JSON response results

##### getRootPath

```java
public String getRootPath()
```

Use this method to get the root of the JSON response returned from the managed source for the particular operation (create user, update user, account aggregation, etc...)

Example root path for the json below: `$.results`

```java
     {
         "results": [
         {
             "id": "12345",
             "name": "John Doe"
             "email": "john.doe@sailpoint.com"
         },
         {
             "id": "54321",
             "name": "Jane Doe",
             "email": "jane.doe@sailpoint.com"
         }
         ]
     }
```

##### setFullUrl

```java
public void setFullUrl(String value)
```

Use this method to set the complete url (endpoint) of the operation that is to be performed for the particular operation

```java
   Example full url for Airtable Get Users call
   ex: https://api.airtable.com/v0/appe0bVnLjyV97hyg/Users
```

**Parameters:**

- `value` - the full url as a string

##### getFullUrl

```java
public String getFullUrl()
```

Use this method to get the complete url (endpoint) of the operation that is to be performed for the particular operation

```java
   Example full url for Airtable Get Users call
   ex: https://api.airtable.com/v0/appe0bVnLjyV97hyg/Users
```

##### setBaseUrl

```java
public void setBaseUrl(String value)
```

Use this method to set the base url (endpoint) of the operation that is to be performed for the particular operation

```java
     Example base url for Airtable Get Users call
     ex: https://api.airtable.com/v0/appe0bVnLjyV97hyg
```

**Parameters:**

- `value` - the base url as a string

##### getBaseUrl

```java
public String getBaseUrl()
```

Use this method to get the base url (endpoint) of the operation that is to be performed for the particular operation

```java
     Example base url for Airtable Get Users call
     ex: https://api.airtable.com/v0/appe0bVnLjyV97hyg
```

##### getSequenceNumberForEndpoint

```java
public int getSequenceNumberForEndpoint()
```

Use this method to get the sequence number for the particular operation (create user, update user, account aggregation, etc...)

##### getUniqueNameForEndPoint

```java
public String getUniqueNameForEndPoint()
```

Use this method to get the unique operation name for the particular operation (create user, update user, account aggregation, etc...)

##### setResMappingObj

```java
public void setResMappingObj(Map value)
```

Use this method to set the response mapping for the response attributes returned from the JSON response of the managed source.

The key would be the attribute name from the source account schema and the value would be the JSON path after the root path.

```java
     {
         "results": [
         {
          "fields": {
             "id": "12345",
             "name": "John Doe"
             "email": "john.doe@sailpoint.com"
          }
         },
         {
          "fields": {
             "id": "54321",
             "name": "Jane Doe",
             "email": "jane.doe@sailpoint.com"
          }
         }
         ]
     }
```

Root path: $.results

Response Map

```java
     {
         "id": "fields.id",
         "name": "fields.name",
         "email": "fields.email"
     }
```

**Parameters:**

- `value` - the mapping of account schema attribute to the JSON path value in the JSON response

##### getResMappingObj

```java
public Map getResMappingObj()
```

Use this method to get the response mapping for the response attributes returned from the JSON response of the managed source.

The key would be the attribute name from the source account schema and the value would be the JSON path after the root path.

```java
     {
         "results": [
         {
          "fields": {
             "id": "12345",
             "name": "John Doe"
             "email": "john.doe@sailpoint.com"
          }
         },
         {
          "fields": {
             "id": "54321",
             "name": "Jane Doe",
             "email": "jane.doe@sailpoint.com"
          }
         }
         ]
     }
```

Root path: $.results

Response Map

```java
     {
         "id": "fields.id",
         "name": "fields.name",
         "email": "fields.email"
     }
```

##### setHeader

```java
public void setHeader(Map value)
```

Use this method to set the header values for the request

```java
     //Set Header Content-Type
     Map headerMap = requestEndPoint.getHeader();
     headerMap.put("Content-Type", "application/json");
     requestEndPoint.setHeader(headerMap);
```

**Parameters:**

- `value` - the map of http headers to send with the request

##### getHeader

```java
public Map getHeader()
```

Use this method to get the header values for the request

```java
     //Set Header Content-Type
     Map headerMap = requestEndPoint.getHeader();
     headerMap.put("Content-Type", "application/json");
     requestEndPoint.setHeader(headerMap);
```

##### addHeader

```java
public void addHeader(String entry, String value)
```

Use this method to add a header value to the existing http header map for the request

```java
     requestEndPoint.addHeader("Authorization", "Bearer " + accessToken);
```

**Parameters:**

- `entry` - the key for the header
- `value` - the value for the header

##### setBody

```java
public void setBody(Map value)
```

Use this method to set the http payload information as a map.

The map must contain three keys `bodyFormat, bodyFormData, jsonBody`. The bodyFormat value can be `raw`

which means the user has provided values as a raw JSON string, otherwise the user has provided the value in the key,value format that must be converted into JSON

**Parameters:**

- `value` - the http payload map

##### getBody

```java
public Map getBody()
```

Use this method to get the http payload information as a map.

The map contains three keys `bodyFormat, bodyFormData, jsonBody`.

##### setResponseCode

```java
public void setResponseCode(List value)
```

Use this method to set the value of successful response codes as a list (200,201,299). This will be respected by the connector.

If any other response codes are returned this would be considered as a request failure.

**Parameters:**

- `value` - the list of successful response code values

##### getResponseCode

```java
public List getResponseCode()
```

Use this method to get the value of successful response codes as a list (200,201,299).

##### getAttributes

```java
public Attributes getAttributes()
```

Use this method to get all the available attributes

##### getAttribute

```java
public Object getAttribute(String name)
```

Use this method to get the value of an attribute

**Parameters:**

- `name` - the name of the attribute

### Class WebServicesClient

```java
public class WebServicesClient extends Object
```

Definition of a Web Services Client interface available to Rule implementors.

#### Fields

##### _client

```java
protected connector.common.http.client.HttpClient _client
```

#### Constructors

##### WebServicesClient

```java
public WebServicesClient()
```

#### Methods

##### configure

```java
public void configure(Map args) throws Exception
```

Configure connection parameters. See the ARG_* constants.

```java
 public static final String ARG_URL = "url";
 public static final String ARG_USERNAME = "username";
 public static final String ARG_PASSWORD = "password";
 public static final String ARG_TIMEOUT = "timeoutInSeconds";
```

**Parameters:**

- `args` - map of the available configuration parameters, ARG_URL, ARG_USERNAME, ARG_PASSWORD, ARG_TIMEOUT

**Throws:**

- `Exception` - The exception thrown by the client

##### getCookies

```java
public List getCookies()
```

Use this method to get a list of cookies associated with the request

**Returns:**

- List of cookies associated with the request

##### executeGet

```java
public String executeGet(Map headers, List<String> allowedStatuses) throws Exception
```

Use this method to execute a GET call with specifying header values and allowed statuses.

**Parameters:**

- `headers` - Any headers needed to authenticate or specify a content-type
- `allowedStatuses` - Allowed response statuses, ie: 200, 201, 400, etc...

**Returns:**

- Get request response object

**Throws:**

- `Exception` - The exception thrown by the client

##### executeGet

```java
public String executeGet(String url, Map headers, List<String> allowedStatuses) throws Exception
```

Use this method to execute a GET call with specifying the url, header values and allowed statuses.

**Parameters:**

- `url` - The url to execute the request against
- `headers` - Any headers needed to authenticate or specify a content-type
- `allowedStatuses` - Allowed response statuses, ie: 200, 201, 400, etc...

**Returns:**

- Get request response object

**Throws:**

- `Exception` - The exception thrown by the client

##### executePost

```java
public String executePost(String url, Object payload, List<String> allowedStatuses) throws Exception
```

Use this method to execute a POST call with specifying the url, payload, and allowed statuses.

**Parameters:**

- `url` - The url to execute the request against
- `payload` - The payload to send to the request endpoint
- `allowedStatuses` - Allowed response statuses, ie: 200, 201, 400, etc...

**Returns:**

- Post request response object

**Throws:**

- `Exception` - The exception thrown by the client

##### executePost

```java
public String executePost(String url, Object payload, Map headers, List<String> allowedStatuses) throws Exception
```

Use this method to execute a POST call with specifying the url, payload, header values and allowed statuses.

**Parameters:**

- `url` - The url to execute the request against
- `payload` - The payload to send to the request endpoint
- `headers` - Any headers needed to authenticate or specify a content-type
- `allowedStatuses` - Allowed response statuses, ie: 200, 201, 400, etc...

**Returns:**

- Post request response object

**Throws:**

- `Exception` - The exception thrown by the client

##### executePut

```java
public String executePut(String url, Object payload, List<String> allowedStatuses) throws Exception
```

Use this method to execute a PUT call with specifying the url, payload, and allowed statuses.

**Parameters:**

- `url` - The url to execute the request against
- `payload` - The payload to send to the request endpoint
- `allowedStatuses` - Allowed response statuses, ie: 200, 201, 400, etc...

**Returns:**

- Put request response object

**Throws:**

- `Exception` - The exception thrown by the client

##### executePut

```java
public String executePut(String url, Object payload, Map headers, List<String> allowedStatuses) throws Exception
```

Use this method to execute a PUT call with specifying the url, payload, header values and allowed statuses.

**Parameters:**

- `url` - The url to execute the request against
- `payload` - The payload to send to the request endpoint
- `headers` - Any headers needed to authenticate or specify a content-type
- `allowedStatuses` - Allowed response statuses, ie: 200, 201, 400, etc...

**Returns:**

- Put request response object

**Throws:**

- `Exception` - The exception thrown by the client

##### executePatch

```java
public String executePatch(String url, Object payload, List<String> allowedStatuses) throws Exception
```

Use this method to execute a PATCH call with specifying the url, payload and allowed statuses.

**Parameters:**

- `url` - The url to execute the request against
- `payload` - The payload to send to the request endpoint
- `allowedStatuses` - Allowed response statuses, ie: 200, 201, 400, etc...

**Returns:**

- Patch request response object

**Throws:**

- `Exception` - The exception thrown by the client

##### executePatch

```java
public String executePatch(String url, Object payload, Map headers, List<String> allowedStatuses) throws Exception
```

Use this method to execute a PATCH call with specifying the url, payload, header values and allowed statuses.

**Parameters:**

- `url` - The url to execute the request against
- `payload` - The payload to send to the request endpoint
- `headers` - Any headers needed to authenticate or specify a content-type
- `allowedStatuses` - Allowed response statuses, ie: 200, 201, 400, etc...

**Returns:**

- Patch request response object

**Throws:**

- `Exception` - The exception thrown by the client

##### getResponseHeaders

```java
public Map<String,String> getResponseHeaders()
```

Get the last executed request's response headers.

**Returns:**

- Map of response headers

##### executeDelete

```java
public String executeDelete(String url, List<String> allowedStatuses) throws Exception
```

Use this method to execute a DELETE call specifying the url and allowed statuses.

**Parameters:**

- `url` - The url to execute the request against
- `allowedStatuses` - Allowed response statuses, ie: 200, 201, 400, etc...

**Returns:**

- Delete request response object

**Throws:**

- `Exception` - The exception thrown by the client

##### executeDelete

```java
public String executeDelete(String url, Map headers, List<String> allowedStatuses) throws Exception
```

Use this method to execute a DELETE call specifying the url, header values and allowed statuses.

**Parameters:**

- `url` - The url to execute the request against
- `headers` - Any headers needed to authenticate or specify a content-type
- `allowedStatuses` - Allowed response statuses, ie: 200, 201, 400, etc...

**Returns:**

- Delete request response object

**Throws:**

- `Exception` - The exception thrown by the client

##### executeDelete

```java
public String executeDelete(String url, Object payload, Map headers, List<String> allowedStatuses) throws Exception
```

Use this method to execute a DELETE call specifying the url, header values and allowed statuses.

**Parameters:**

- `url` - The url to execute the request against
- `payload` - The payload to send to the request endpoint
- `headers` - Any headers needed to authenticate or specify a content-type
- `allowedStatuses` - Allowed response statuses, ie: 200, 201, 400, etc...

**Returns:**

- Delete request response object

**Throws:**

- `Exception` - The exception thrown by the client

## sailpoint.object

### Class Application

```java
public class Application extends sailpoint.object.SailPointObject
```

A class to represent Sources within Identity Now.

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.xml.PersistentXmlObject`, `sailpoint.tools.xml.XMLReferenceTarget`

#### Constructors

##### Application

```java
public Application()
```

#### Methods

##### getAttributes

```java
public Attributes<String,Object> getAttributes()
```

This method returns all attributes related to the application. These attributes correspond to the connectorAttributes returned via API for sources.

##### getAttributeValue

```java
public Object getAttributeValue(String name)
```

This method returns the value of the attribute name provided. Depending on the data type of the value you can cast it to the proper type.

```java
 List listOfAttributes = (List) application.getAttributeValue("list");
 String attribute = (String) application.getAttributeValue("string");
 Map mapOfAttributes = (Map) application.getAttributeValue("map");
```

**Parameters:**

- `name` - The name of the attribute

**Returns:**

- The value of the attribute

##### getStringAttributeValue

```java
public String getStringAttributeValue(String name)
```

This method returns the string value of the attribute name provided.

**Parameters:**

- `name` - The name of the attribute

**Returns:**

- The value of the attribute

##### getSchemas

```java
public List<Schema> getSchemas()
```

This gets the schemas of the application. This typically retrieves the schema of accounts as well as the schema for groups more commonly known as entitlements.

**Returns:**

- A list of schema objects

##### getIntAttributeValue

```java
public int getIntAttributeValue(String name)
```

Get the integer value of an application attribute.

**Parameters:**

- `name` - the name of the attribute to retrieve

**Returns:**

- the integer value of the attribute provided

##### getManagerCorrelationFilter

```java
public Filter.LeafFilter getManagerCorrelationFilter()
```

Get the manager correlation logic. Ex: "identificationNumber == \"manager\""

**Returns:**

- the string representation of the manager correlation object

##### getPasswordPolicies

```java
public List<sailpoint.object.PasswordPolicyHolder> getPasswordPolicies()
```

Get the password policies of the associated application

**Returns:**

- the array of password policies

##### getAccountSchema

```java
public Schema getAccountSchema()
```

Get the schema properties of the accounts on this application.

**Returns:**

- the account schema object

##### getSchema

```java
public Schema getSchema(String type)
```

Get the schema of the type provided.

**Parameters:**

- `type` - the type of the schema, can be either `group`(entitlement) or `account`

**Returns:**

- the schema object

### Class AttributeDefinition

```java
public class AttributeDefinition extends BaseAttributeDefinition
```

#### Constructors

##### AttributeDefinition

```java
public AttributeDefinition()
```

#### Methods

##### isEntitlement

```java
public boolean isEntitlement()
```

##### isMulti

```java
public boolean isMulti()
```

**Overrides:**

- `isMulti` in class `BaseAttributeDefinition`

### Class Attributes<K,V>

```java
public class Attributes<K,V> extends HashMap<K,V>
```

**All Implemented Interfaces:**

- `Serializable`, `Cloneable`, `Map<K,V>`

#### Constructors

##### Attributes

```java
public Attributes()
```

##### Attributes

```java
public Attributes(Attributes<String,Object> arguments)
```

#### Methods

##### getMap

```java
public Map<K,V> getMap()
```

##### getList

```java
public List getList(String attributeName)
```

##### getStringList

```java
public List<String> getStringList(String name)
```

##### getString

```java
public String getString(String attributeName)
```

##### getKeys

```java
public List<String> getKeys()
```

##### putClean

```java
public void putClean(K key, V value)
```

### Class BaseAttributeDefinition

```java
public abstract class BaseAttributeDefinition extends Object
```

**Direct Known Subclasses:**

- `AttributeDefinition`, `Field`

#### Fields

##### TYPE_STRING

```java
public static final String TYPE_STRING
```

##### TYPE_SECRET

```java
public static final String TYPE_SECRET
```

##### TYPE_LONG

```java
public static final String TYPE_LONG
```

##### TYPE_INT

```java
public static final String TYPE_INT
```

##### TYPE_BOOLEAN

```java
public static final String TYPE_BOOLEAN
```

##### TYPE_DATE

```java
public static final String TYPE_DATE
```

##### TYPE_PERMISSION

```java
public static final String TYPE_PERMISSION
```

##### TYPE_RULE

```java
public static final String TYPE_RULE
```

##### TYPE_IDENTITY

```java
public static final String TYPE_IDENTITY
```

##### _categoryName

```java
protected String _categoryName
```

##### _allowedValues

```java
protected List<Object> _allowedValues
```

##### _required

```java
protected boolean _required
```

#### Constructors

##### BaseAttributeDefinition

```java
public BaseAttributeDefinition()
```

#### Methods

##### getName

```java
public String getName()
```

##### setName

```java
public void setName(String name)
```

##### getDisplayName

```java
public String getDisplayName()
```

##### setDisplayName

```java
public void setDisplayName(String name)
```

##### getType

```java
public String getType()
```

##### setType

```java
public void setType(String type)
```

##### isMulti

```java
public boolean isMulti()
```

##### setMulti

```java
public void setMulti(boolean b)
```

##### isMultiValued

```java
public boolean isMultiValued()
```

##### setMultiValued

```java
public void setMultiValued(boolean b)
```

##### getDescription

```java
public String getDescription()
```

##### setDescription

```java
public void setDescription(String description)
```

##### getCategoryName

```java
public String getCategoryName()
```

##### setCategoryName

```java
public void setCategoryName(String categoryName)
```

##### isRequired

```java
public boolean isRequired()
```

##### setRequired

```java
public void setRequired(boolean required)
```

##### getDefaultValue

```java
public Object getDefaultValue()
```

##### setDefaultValue

```java
public void setDefaultValue(Object defaultValue)
```

##### getDisplayableName

```java
public String getDisplayableName(Locale locale)
```

### Class Bundle

```java
public class Bundle extends Object
```

A class to represent Roles in IdentityNow

#### Constructors

##### Bundle

```java
public Bundle()
```

#### Methods

##### getDisplayName

```java
public String getDisplayName()
```

Get the display name of the bundle (Role)

**Returns:**

- the displayName

##### getDisplayableName

```java
public String getDisplayableName()
```

Get the displayable name of the bundle (Role) If the displayName is empty, return the name

**Returns:**

- the displayableName or Name

##### getType

```java
public String getType()
```

Get the type of the bundle (Role)

**Returns:**

- the bundle type

### Class Entitlement

```java
public class Entitlement extends Object
```

#### Constructors

##### Entitlement

```java
public Entitlement(String applicationName, String attributeName, String attributeValue, String description, Locale locale)
```

#### Methods

##### getApplicationName

```java
public String getApplicationName()
```

##### getAttributeName

```java
public String getAttributeName()
```

##### getAttributeValue

```java
public String getAttributeValue()
```

##### getDescription

```java
public String getDescription()
```

##### getAccountEntitlements

```java
public static List<Entitlement> getAccountEntitlements(Locale locale, Link link, String attributeFilter)
```

### Class Field

```java
public class Field extends BaseAttributeDefinition
```

#### Constructors

##### Field

```java
public Field()
```

#### Methods

##### getUnqualifiedName

```java
public String getUnqualifiedName()
```

##### getStringAttribute

```java
public String getStringAttribute(String name)
```

##### getApplication

```java
public String getApplication()
```

##### getAttribute

```java
public Object getAttribute(String attribute)
```

##### setAttribute

```java
public void setAttribute(String attribute, Object value)
```

### Class Filter

```java
public abstract class Filter extends sailpoint.tools.xml.AbstractXmlObject implements Serializable, sailpoint.tools.xml.IXmlEqualable<Filter>
```

A Filter is an abstract class that is used to express boolean logical expressions. The static methods on this class should be considered the public API as they are the most straight-forward to use when constructing query filters. Note that `Filter.toExpression()` can be fed back into `Filter.compile(String)` to reconstruct a filter.

The inner classes are public, but are typically only used in an SPI to convert Filters into consumer-specific queries (for example - an LDAP filter string).

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.xml.IXmlEqualable<Filter>`, `sailpoint.tools.xml.PersistentXmlObject`

#### Constructors

##### Filter

```java
public Filter()
```

#### Methods

##### clone

```java
public static Filter clone(Filter src)
```

Perform a shallow copy of a filter. Here "shallow" means that the structure of the filter is cloned, but not the values used in the leaf filters. This is intended for use by query optimizers that might need to change the structure of the filter as well as do name mapping, but do not need to touch the values. Some values used in filters are not currently XML serializable but even if it were, cloning the values to do query optimization is expensive and best avoided.

##### compile

```java
public static Filter compile(String filter) throws sailpoint.tools.Parser.ParseException
```

Compile a filter from its String representation.

**Parameters:**

- `filter` - The filter string.

**Returns:**

- The Filter that is compiled from the given string.

**Throws:**

- `sailpoint.tools.Parser.ParseException` - If the format of the filter is incorrect.

**See Also:**

- `Filter.FilterCompiler`

##### fromExample

```java
public static Filter fromExample(Object o) throws sailpoint.tools.GeneralException
```

Create a Filter from an example object. This will return an AND filter that compares equality for each non-null property on the given object. Null is returned if the given object does not have any non-null properties.

**Parameters:**

- `o` - The object for which to create the Filter.

**Returns:**

- An AND filter that compares equality for each non-null property on the given object. Null is returned if the given object does not have any non-null properties.

**Throws:**

- `sailpoint.tools.GeneralException` - If there is a problem reading the properties from the given object.

##### eq

```java
public static Filter eq(String propertyName, Object value) throws IllegalArgumentException
```

Check that the given property is equal to the given value.

**Throws:**

- `IllegalArgumentException`

##### ne

```java
public static Filter ne(String propertyName, Object value) throws IllegalArgumentException
```

Check that the given property is not equal to the given value.

**Throws:**

- `IllegalArgumentException`

##### lt

```java
public static Filter lt(String propertyName, Object value) throws IllegalArgumentException
```

Check that the given property is less than the given value.

**Throws:**

- `IllegalArgumentException`

##### gt

```java
public static Filter gt(String propertyName, Object value) throws IllegalArgumentException
```

Check that the given property is greater than the given value.

**Throws:**

- `IllegalArgumentException`

##### le

```java
public static Filter le(String propertyName, Object value) throws IllegalArgumentException
```

Check that the given property is less than or equal to the given value.

**Throws:**

- `IllegalArgumentException`

##### ge

```java
public static Filter ge(String propertyName, Object value) throws IllegalArgumentException
```

Check that the given property is greater than or equal to the given value.

**Throws:**

- `IllegalArgumentException`

##### in

```java
public static Filter in(String propertyName, Collection<?> value) throws IllegalArgumentException
```

Check that the given single-valued property has a value within the given set of values.

**Throws:**

- `IllegalArgumentException`

##### containsAll

```java
public static Filter containsAll(String propertyName, Collection value)
```

Check that the given multi-valued property contains all of the given values.

##### like

```java
public static Filter like(String propertyName, Object value)
```

Check that the given string property contains the given value as a substring.

##### like

```java
public static Filter like(String propertyName, Object value, Filter.MatchMode matchMode)
```

Check that the given string property contains the given value according to the given match mode.

##### notnull

```java
public static Filter notnull(String propertyName)
```

Check that the given property is not null.

##### isnull

```java
public static Filter isnull(String propertyName)
```

Check that the given property is null.

##### isempty

```java
public static Filter isempty(String propertyName)
```

Check that the given multi-valued property is empty.

##### join

```java
public static Filter join(String property, String joinProperty)
```

Join the given property to the requested fully-qualified join property. As an example, if you are filtering Cars based on engine size but do not have a direct reference to the engine, the filter might look like this: `Filter engineJoin = Filter.join("car.engineModel", "Engine.model"); Filter engineSize = Filter.gt("Engine.size", 289); Filter engineCheck = Filter.and(engineJoin, engineSize);`

**Parameters:**

- `property` - The property on entity being filter to join through. For example, "identity".
- `joinProperty` - The fully-qualified property name to join to. For example, "Identity.name".

##### collectionCondition

```java
public static Filter collectionCondition(String collectionProperty, Filter compoundFilter)
```

Check that the given collection (multi-valued) property has elements that match the given compoundFilter. The property names in the compound filter should be rooted from the collectionProperty.

Example 1: Check to see if a Car's front doors both have power locks. `// Note that these properties assume that they are rooted at the "doors" // property rather than the Car. Filter driverSide = Filter.and(Filter.eq("position", "frontDriver"), Filter.eq("powerLock", true)); Filter passengerSide = Filter.and(Filter.eq("position", "frontPassenger"), Filter.eq("powerLock", true)); Filter.collectionCondition("doors", Filter.and(driverSide, passengerSide));`

Example 2: Check to see if either of a Car's front doors have power locks. `// Note that these properties assume that they are rooted at the "doors" // property rather than the Car. Filter driverSide = Filter.and(Filter.eq("position", "frontDriver"), Filter.eq("powerLock", true)); Filter passengerSide = Filter.and(Filter.eq("position", "frontPassenger"), Filter.eq("powerLock", true)); Filter.collectionCondition("doors", Filter.or(driverSide, passengerSide));`

**Parameters:**

- `collectionProperty` - The collection (multi-valued) property to check the elements on.
- `compoundFilter` - The composite filter (for example - AND or OR) that will filter the elements.

**Returns:**

- A Filter that checks that the given collection property has elements that match the given compoundFilter.

**Throws:**

- `IllegalArgumentException` - If the compoundFilter is not an AND or OR.

##### subquery

```java
public static Filter subquery(String property, Class<?> subqueryClass, String subqueryProperty, Filter subqueryFilter)
```

Perform a subquery where the given property on the current class is found in a subquery over the given subquery class/property/filter. For example, if you want to find all Identities that have risky roles named after them, you would do the following: `Filter.subquery("firstname", Bundle.class, "name", Filter.gt("riskScoreWeight", 500));` This turns into a query looking for Identities with a first name in the result set of role names with risk scores greater than 500. In pseudo SQL, this would look like:

```java
   select *
     from Identity
    where firstname in (select name from Bundle where riskScoreWeight > 500)
```

Note that a similar effect can be achieved by using Filter.join(), but this allows performing multiple subqueries on the same table, whereas a joined table can only be joined once.

**Parameters:**

- `property` - The property on the query class to compared in against the results of the subquery.
- `subqueryClass` - The class to query over in the subquery.
- `subqueryProperty` - The property on the subquery class to compare against.
- `subqueryFilter` - The possibly-null filter to apply to the subquery.

**Returns:**

- A subquery filter.

##### and

```java
public static Filter and(Filter filter1, Filter filter2)
```

Combine the given filters with an AND conjunction.

##### and

```java
public static Filter and(List<Filter> children)
```

Combine the given filters with an AND conjunction.

##### and

```java
public static Filter and(Filter... children)
```

Combine the given filters with an AND conjunction.

##### or

```java
public static Filter or(Filter filter1, Filter filter2)
```

Combine the given filters with an OR conjunction.

##### or

```java
public static Filter or(List<Filter> children)
```

Combine the given filters with an OR conjunction.

##### or

```java
public static Filter or(Filter... children)
```

Combine the given filters with an OR conjunction.

##### not

```java
public static Filter not(Filter filter)
```

Negate the given filter.

##### ignoreCase

```java
public static Filter ignoreCase(Filter filter)
```

Apply case-insensitivity to the given filter.

##### getValueEscapeStyle

```java
public Filter.ValueEscapeStyle getValueEscapeStyle()
```

##### setValueEscapeStyle

```java
public void setValueEscapeStyle(Filter.ValueEscapeStyle valueEscapeStyle)
```

##### accept

```java
public abstract void accept(Filter.FilterVisitor visitor) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### getExpression

```java
public abstract String getExpression()
```

##### getExpression

```java
public String getExpression(boolean readable)
```

**Parameters:**

- `readable` - Specify expression for machine for human readable language

**Returns:**

- String expression

##### equals

```java
public boolean equals(Object o)
```

**Overrides:**

- `equals` in class `Object`

##### contentEquals

```java
public boolean contentEquals(Filter other)
```

**Specified by:**

- `contentEquals` in interface `sailpoint.tools.xml.IXmlEqualable<Filter>`

##### hashCode

```java
public int hashCode()
```

**Overrides:**

- `hashCode` in class `Object`

### Class Filter.BaseFilterVisitor

```java
public static class Filter.BaseFilterVisitor extends Object implements Filter.FilterVisitor
```

Base implementation of a FilterVisitor that throws unsupported exceptions for all operations.

**All Implemented Interfaces:**

- `Filter.FilterVisitor`

#### Constructors

##### BaseFilterVisitor

```java
public BaseFilterVisitor()
```

#### Methods

##### visitAnd

```java
public void visitAnd(Filter.CompositeFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitAnd` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitOr

```java
public void visitOr(Filter.CompositeFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitOr` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitNot

```java
public void visitNot(Filter.CompositeFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitNot` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitEQ

```java
public void visitEQ(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitEQ` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitNE

```java
public void visitNE(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitNE` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitLT

```java
public void visitLT(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitLT` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitGT

```java
public void visitGT(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitGT` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitLE

```java
public void visitLE(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitLE` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitGE

```java
public void visitGE(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitGE` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitIn

```java
public void visitIn(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitIn` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitContainsAll

```java
public void visitContainsAll(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitContainsAll` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitLike

```java
public void visitLike(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitLike` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitNotNull

```java
public void visitNotNull(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitNotNull` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitIsNull

```java
public void visitIsNull(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitIsNull` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitIsEmpty

```java
public void visitIsEmpty(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitIsEmpty` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitJoin

```java
public void visitJoin(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitJoin` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitCollectionCondition

```java
public void visitCollectionCondition(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitCollectionCondition` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitSubquery

```java
public void visitSubquery(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `visitSubquery` in interface `Filter.FilterVisitor`

**Throws:**

- `sailpoint.tools.GeneralException`

### Class Filter.CompositeFilter

```java
public static class Filter.CompositeFilter extends Filter
```

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.xml.IXmlEqualable<Filter>`, `sailpoint.tools.xml.PersistentXmlObject`

#### Constructors

##### CompositeFilter

```java
public CompositeFilter()
```

##### CompositeFilter

```java
public CompositeFilter(Filter.BooleanOperation operation, Filter... children)
```

##### CompositeFilter

```java
public CompositeFilter(Filter.BooleanOperation operation, List<Filter> children)
```

##### CompositeFilter

```java
public CompositeFilter(Filter.CompositeFilter src)
```

Shallow copy for the optimizer.

#### Methods

##### getOperation

```java
public Filter.BooleanOperation getOperation()
```

##### setOperation

```java
public void setOperation(Filter.BooleanOperation op)
```

##### getChildren

```java
public List<Filter> getChildren()
```

##### setChildren

```java
public void setChildren(List<Filter> children)
```

##### add

```java
public void add(Filter child)
```

##### toString

```java
public String toString()
```

**Overrides:**

- `toString` in class `Object`

##### getExpression

```java
public String getExpression()
```

Alternate getter for the string representation that can be called from JSF.

**Specified by:**

- `getExpression` in class `Filter`

##### accept

```java
public void accept(Filter.FilterVisitor visitor) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `accept` in class `Filter`

**Throws:**

- `sailpoint.tools.GeneralException`

### Class Filter.FilterCompiler

```java
public static class Filter.FilterCompiler extends Object
```

A compiler that can create a Filter from a string representation using the following grammar (note the Java-like syntax):

```java
 String literals should have double-quotes.
 true/false are treated as boolean literals
 digits are treated as numbers
 the string value 'null' (no quotes) is treated as null
 fully-qualified constants are resolved to enums
 everything else is assumed to be the property name

 Leafs:
  Any comparison operator can be prepended with an 'i' to signify a
  case-insensitive comparison (for example - i==, i!=, etc...).

  EQ - propertyName == value
  NE - propertyName != value
  LT - propertyName < value 
  GT - propertyName > value
  LE - propertyName <= value
  GE - propertyName >= value
  IN - propertyName.in({ "foo", "bar", "baz" }) (or inIgnoreCase())
  CONTAINS_ALL - propertyName.containsAll({ "foo", "bar", "baz" })
                 (or containsAllIgnoreCase())
  ISNULL - propertyName.isNull()
  NOTNULL - propertyName.notNull()
  ISEMPTY - propertyName.isEmpty()
  
  LIKE
    - EXACT - propertyName == value
    - START - propertyName.startsWith(value) (or startsWithIgnoreCase())
    - END - propertyName.endsWith(value) (or endsWithIgnoreCase())
    - ANYWHERE - propertyName.contains(value) (or containsIgnoreCase())

  JOIN - propertyName.join(ClassName.propertyName)
  
  COLLECTION_CONDITION -
    propertyName.collectionCondition("fooProp == \"bar\"")
    
    Note that the parameter to collectionCondition() is the string
    representation (with quotes escaped) of the collection element filter.

  SUBQUERY
    propertyName.subquery("firstname", sailpoint.object.Bundle, "name", "riskScoreWeight > 500");
    
    A subquery takes the following parameters:
     - property
     - subquery class
     - subquery property
     - subquery filter: Either a string representation of a filter (with
       quotes escaped) or null.

 Composites:
  AND - (expr && expr)
  OR - (expr || expr)
  NOT - !(expr)
```

.

**Enclosing class:**

- Filter

#### Constructors

##### FilterCompiler

```java
public FilterCompiler()
```

#### Methods

##### compileFilter

```java
public Filter compileFilter(String filter) throws sailpoint.tools.Parser.ParseException
```

**Throws:**

- `sailpoint.tools.Parser.ParseException`

### Class Filter.FilterCompiler.IdentitiferLookAhead

```java
public static class Filter.FilterCompiler.IdentitiferLookAhead extends sailpoint.tools.Parser.BaseLookAhead
```

Identifiers can have ambiguity because they can contain spaces. To figure out if a space should be a part of the identifier or not, look ahead to see if the next part of the string is something we expect in the grammar after an identifier - either a dot (for a dotted property), a parenthesis (when using an identifier as a function name), or an operator.

**All Implemented Interfaces:**

- `sailpoint.tools.Parser.LookAhead`

#### Constructors

##### IdentitiferLookAhead

```java
public IdentitiferLookAhead()
```

#### Methods

##### isAmbiguous

```java
public boolean isAmbiguous(char c)
```

Description copied from interface: `sailpoint.tools.Parser.LookAhead`

##### continueParsingInternal

```java
public boolean continueParsingInternal(sailpoint.tools.Parser p)
```

Description copied from class: `sailpoint.tools.Parser.BaseLookAhead`

**Specified by:**

- `continueParsingInternal` in class `sailpoint.tools.Parser.BaseLookAhead`

### Class Filter.LeafFilter

```java
public static class Filter.LeafFilter extends Filter
```

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.xml.IXmlEqualable<Filter>`, `sailpoint.tools.xml.PersistentXmlObject`

#### Constructors

##### LeafFilter

```java
public LeafFilter()
```

##### LeafFilter

```java
public LeafFilter(Filter.LogicalOperation operation, String property)
```

##### LeafFilter

```java
public LeafFilter(Filter.LogicalOperation operation, String property, Object value)
```

##### LeafFilter

```java
public LeafFilter(Filter.LogicalOperation operation, String property, Object value, Filter.MatchMode matchMode)
```

##### LeafFilter

```java
public LeafFilter(String property, Filter.CompositeFilter collectionCondition)
```

##### LeafFilter

```java
public LeafFilter(Filter.LogicalOperation operation, String property, Class<?> subqueryClass, String subqueryProperty, Filter subqueryFilter)
```

##### LeafFilter

```java
public LeafFilter(Filter.LeafFilter src)
```

Shallow copy for the optimizer. it is important to NOT try to clone the _value.

#### Methods

##### getOperation

```java
public Filter.LogicalOperation getOperation()
```

##### setOperation

```java
public void setOperation(Filter.LogicalOperation op)
```

##### getMatchMode

```java
public Filter.MatchMode getMatchMode()
```

##### setMatchMode

```java
public void setMatchMode(Filter.MatchMode mm)
```

##### getMatchModeString

```java
public String getMatchModeString(String value, String wild)
```

Utility to get the MatchMode.toMatchString value checking for null.

##### getProperty

```java
public String getProperty()
```

##### setProperty

```java
public void setProperty(String property)
```

##### getJoinProperty

```java
public String getJoinProperty()
```

##### setJoinProperty

```java
public void setJoinProperty(String joinProperty)
```

##### getValue

```java
public Object getValue()
```

##### setValue

```java
public void setValue(Object val)
```

##### getCast

```java
public String getCast()
```

##### setCast

```java
public void setCast(String _cast)
```

##### getValueXMLAttribute

```java
public String getValueXMLAttribute()
```

##### setValueXMLAttribute

```java
public void setValueXMLAttribute(String value)
```

##### getValueXMLElement

```java
public Object getValueXMLElement()
```

##### setValueXMLElement

```java
public void setValueXMLElement(Object value)
```

##### isIgnoreCase

```java
public boolean isIgnoreCase()
```

##### setIgnoreCase

```java
public void setIgnoreCase(boolean ignoreCase)
```

##### getCollectionCondition

```java
public Filter.CompositeFilter getCollectionCondition()
```

##### setCollectionCondition

```java
public void setCollectionCondition(Filter.CompositeFilter filter)
```

##### getSubqueryClass

```java
public Class<?> getSubqueryClass()
```

##### setSubqueryClass

```java
public void setSubqueryClass(Class<?> clazz)
```

##### getSubqueryProperty

```java
public String getSubqueryProperty()
```

##### setSubqueryProperty

```java
public void setSubqueryProperty(String property)
```

##### getSubqueryFilter

```java
public Filter getSubqueryFilter()
```

##### setSubqueryFilter

```java
public void setSubqueryFilter(Filter filter)
```

##### toString

```java
public String toString()
```

**Overrides:**

- `toString` in class `Object`

##### getExpression

```java
public String getExpression()
```

Alternate getter for the string representation that can be called from JSF.

**Specified by:**

- `getExpression` in class `Filter`

##### accept

```java
public void accept(Filter.FilterVisitor visitor) throws sailpoint.tools.GeneralException
```

**Specified by:**

- `accept` in class `Filter`

**Throws:**

- `sailpoint.tools.GeneralException`

### Class Identity

```java
public class Identity extends sailpoint.object.AbstractCertifiableEntity
```

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.xml.PersistentXmlObject`, `sailpoint.tools.xml.XMLReferenceTarget`

#### Constructors

##### Identity

```java
public Identity()
```

#### Methods

##### toString

```java
public String toString()
```

Get the calling Identity as a string

**Overrides:**

- `toString` in class `sailpoint.object.SailPointObject`

**Returns:**

- The string representation of the Identity

##### getId

```java
public String getId()
```

Get the calling Identity Id

**Overrides:**

- `getId` in class `sailpoint.object.SailPointObject`

**Returns:**

- The string Id of the Identity

##### getName

```java
public String getName()
```

Get the calling Identity name

**Overrides:**

- `getName` in class `sailpoint.object.SailPointObject`

**Returns:**

- The string name of the Identity

##### getManager

```java
public Identity getManager()
```

Get's the calling Identities Manager Object

**Returns:**

- The manager's Identity Object

##### getManagerStatus

```java
public boolean getManagerStatus()
```

Get true/false if the Identity is a manager

**Returns:**

- true/false is the Identity a manager

##### getLinks

```java
public List<Link> getLinks()
```

Get a list of links that the Identity is connected to

**Returns:**

- List of Link Objects

##### getLinksByAppIdOrName

```java
public List<Link> getLinksByAppIdOrName(String id, String name)
```

Get a list of links that the Identity is connected to from the specified application id or name. You can only specify the id or name.

**Parameters:**

- `id` - the identifier of the application
- `name` - the name of the application

**Returns:**

- List of Link(Account) Objects

##### getAssignedRoles

```java
public List<Bundle> getAssignedRoles()
```

Get a list of Bundle Objects of the assigned Roles of the Identity

**Overrides:**

- `getAssignedRoles` in class `sailpoint.object.AbstractCertifiableEntity`

**Returns:**

- List of Bundle Objects

##### getBundles

```java
public List<Bundle> getBundles()
```

**Overrides:**

- `getBundles` in class `sailpoint.object.AbstractCertifiableEntity`

**Returns:**

- List of all detected roles for this entity.

##### getAttributes

```java
public Attributes<String,Object> getAttributes()
```

##### isCorrelated

```java
public boolean isCorrelated()
```

##### getFirstname

```java
public String getFirstname()
```

Get the first name of the Identity

**Returns:**

- the first name as a String

##### getLastname

```java
public String getLastname()
```

Get the last name of the Identity

**Returns:**

- the last name as a String

##### getFullName

```java
public String getFullName()
```

Get the full name of the Identity

**Specified by:**

- `getFullName` in class `sailpoint.object.AbstractCertifiableEntity`

**Returns:**

- the full name as a String

##### getDisplayName

```java
public String getDisplayName()
```

Get the display name of the Identity

**Returns:**

- the display name as a String

##### getDisplayableName

```java
public String getDisplayableName()
```

##### getEmail

```java
public String getEmail()
```

Get the email of the Identity

**Returns:**

- the email as a String

##### isInactive

```java
public boolean isInactive()
```

Description copied from class: `sailpoint.object.AbstractCertifiableEntity`

**Overrides:**

- `isInactive` in class `sailpoint.object.AbstractCertifiableEntity`

**Returns:**

- if this entity is "inactive". If the entity does not support the notion of "inactive", this returns false.

##### getAttribute

```java
public Object getAttribute(String name)
```

Get the attribute value given the name of the attribute

**Parameters:**

- `name` - The name of the attribute to get on an Identity. Examples include: manager, administrator, bundles, assignedRoles, capabilities, rights, workgroups, managerStatus, lastRefresh, correlated

**Returns:**

- the attribute Object

##### getStringAttribute

```java
public String getStringAttribute(String name)
```

Get the attribute value as a string given the name of the attribute on the Identity.

**Parameters:**

- `name` -

**Returns:**

- the attribute value as a string

##### getLink

```java
public Link getLink(Application res)
```

##### getAssignedRole

```java
public Bundle getAssignedRole(String id)
```

##### getRoleAssignments

```java
public List<RoleAssignment> getRoleAssignments()
```

Description copied from class: `sailpoint.object.AbstractCertifiableEntity`

**Overrides:**

- `getRoleAssignments` in class `sailpoint.object.AbstractCertifiableEntity`

**Returns:**

- List of all role assignments for this entity

##### getTypeName

```java
public String getTypeName(boolean plural)
```

Description copied from class: `sailpoint.object.AbstractCertifiableEntity`

**Specified by:**

- `getTypeName` in class `sailpoint.object.AbstractCertifiableEntity`

**Parameters:**

- `plural` - Should the type name be plural?

**Returns:**

- Entity type name is pluralized if plural flag is true

##### getType

```java
public String getType()
```

##### isDifferencable

```java
public boolean isDifferencable()
```

Indicates that you can difference this entity. In some cases, such as AccountGroup/ManagedAttribute objects, you cannot. This allows the certification to skip the differencing step.

**Specified by:**

- `isDifferencable` in class `sailpoint.object.AbstractCertifiableEntity`

**Returns:**

- true if this entity can be differenced

### Class IntegrationConfig

```java
public class IntegrationConfig extends Object
```

The target integration application object that references this before/after rule.

#### Fields

##### EXEC_STYLE_REQUEST

```java
public static final String EXEC_STYLE_REQUEST
```

##### EXEC_STYLE_SYNCHRONOUS

```java
public static final String EXEC_STYLE_SYNCHRONOUS
```

##### ATT_HOST

```java
public static final String ATT_HOST
```

##### ATT_URL

```java
public static final String ATT_URL
```

##### ATT_USERNAME

```java
public static final String ATT_USERNAME
```

##### ATT_NAME

```java
public static final String ATT_NAME
```

##### ATT_PASSWORD

```java
public static final String ATT_PASSWORD
```

##### ATT_PASSWORD_CONFIRM

```java
public static final String ATT_PASSWORD_CONFIRM
```

##### ATT_ROLE_SYNC_HISTORY

```java
public static final String ATT_ROLE_SYNC_HISTORY
```

##### ROLE_SYNC_STYLE_NONE

```java
public static final String ROLE_SYNC_STYLE_NONE
```

##### ROLE_SYNC_STYLE_DETECTABLE

```java
public static final String ROLE_SYNC_STYLE_DETECTABLE
```

##### ROLE_SYNC_STYLE_ASSIGNABLE

```java
public static final String ROLE_SYNC_STYLE_ASSIGNABLE
```

##### ROLE_SYNC_STYLE_DUAL

```java
public static final String ROLE_SYNC_STYLE_DUAL
```

##### ATT_UNIVERSAL_MANAGER

```java
public static final String ATT_UNIVERSAL_MANAGER
```

##### ATT_OPERATIONS

```java
public static final String ATT_OPERATIONS
```

##### OP_SET_PASSWORD

```java
public static final String OP_SET_PASSWORD
```

##### ATT_NO_PROVISIONING_REQUESTS

```java
public static final String ATT_NO_PROVISIONING_REQUESTS
```

##### ATT_PROVISIONING_REQUEST_EXPIRATION

```java
public static final String ATT_PROVISIONING_REQUEST_EXPIRATION
```

##### ATT_NO_PERMISSIONS

```java
public static final String ATT_NO_PERMISSIONS
```

##### ATT_NO_GROUP_PERMISSIONS

```java
public static final String ATT_NO_GROUP_PERMISSIONS
```

##### ATT_GROUP_PROVISIONING

```java
public static final String ATT_GROUP_PROVISIONING
```

##### ATT_SCHEMA_PROVISIONING_MAP

```java
public static final String ATT_SCHEMA_PROVISIONING_MAP
```

##### ATT_STATUS_SUCCESS_IS_COMMITTED

```java
public static final String ATT_STATUS_SUCCESS_IS_COMMITTED
```

#### Constructors

##### IntegrationConfig

```java
public IntegrationConfig()
```

#### Methods

##### getAttribute

```java
public Object getAttribute(String name)
```

##### getName

```java
public String getName()
```

### Class Link

```java
public class Link extends sailpoint.object.SailPointObject
```

The Link class is a reference to a single account within an application (Source)

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.xml.PersistentXmlObject`, `sailpoint.tools.xml.XMLReferenceTarget`

#### Constructors

##### Link

```java
public Link()
```

#### Methods

##### getApplication

```java
public Application getApplication()
```

Get the application that this link references

**Returns:**

- the application object

##### getApplicationName

```java
public String getApplicationName()
```

Get the application name that this link references

**Returns:**

- the application name

##### getApplicationId

```java
public String getApplicationId()
```

Get the application id that this link references

##### getIdentity

```java
public Identity getIdentity()
```

Get the Identity object that this link references

**Returns:**

- the Identity tied to this link

##### getEntitlementAttributes

```java
public Attributes getEntitlementAttributes()
```

Get the Entitlement Attributes of the link

**Returns:**

- the attributes of the entitlement

##### getNativeIdentity

```java
public String getNativeIdentity()
```

Get the string value of the link's native identity.

**Returns:**

- the native identity

##### getEntitlements

```java
public List<Entitlement> getEntitlements(Locale locale, String attributeFilter) throws sailpoint.tools.GeneralException
```

Get a list of entitlements for the account link

**Parameters:**

- `locale` -
- `attributeFilter` -

**Returns:**

- a list of entitlements

**Throws:**

- `sailpoint.tools.GeneralException`

##### getAttribute

```java
public Object getAttribute(String name)
```

Get a single attribute of the account link

**Parameters:**

- `name` - the name of the attribute to retrieve

**Returns:**

- the given attributes value

##### getAttributes

```java
public Attributes<String,Object> getAttributes()
```

Get the attributes of the account link

**Returns:**

- the attributes of the linked account

##### getDisplayableName

```java
public String getDisplayableName()
```

Get the display name of the account link

**Returns:**

- the display name, if the display name is null return the native identity

##### isDisabled

```java
public boolean isDisabled()
```

A true or false value if the account is disabled

**Overrides:**

- `isDisabled` in class `sailpoint.object.SailPointObject`

**Returns:**

- true or false if the account is disabled

### Class ManagedAttribute

```java
public class ManagedAttribute extends Object implements Cloneable
```

**All Implemented Interfaces:**

- `Cloneable`

#### Fields

##### OLD_PERMISSION_ATTRIBUTE

```java
@Deprecated public static final String OLD_PERMISSION_ATTRIBUTE
```

##### CONFIG_DEFAULT_LANG

```java
public static final String CONFIG_DEFAULT_LANG
```

##### CONFIG_LANGUAGES

```java
public static final String CONFIG_LANGUAGES
```

##### SYSTEM_ATTRIBUTES

```java
public static final String[] SYSTEM_ATTRIBUTES
```

##### PROV_ATTRIBUTE

```java
public static final String PROV_ATTRIBUTE
```

##### PROV_DISPLAY_NAME

```java
public static final String PROV_DISPLAY_NAME
```

##### PROV_DESCRIPTIONS

```java
public static final String PROV_DESCRIPTIONS
```

##### PROV_REQUESTABLE

```java
public static final String PROV_REQUESTABLE
```

##### PROV_OWNER

```java
public static final String PROV_OWNER
```

##### PROV_SCOPE

```java
public static final String PROV_SCOPE
```

##### PROV_MANAGED_ATTRIBUTE_TYPE

```java
public static final String PROV_MANAGED_ATTRIBUTE_TYPE
```

##### PROV_CLASSIFICATIONS

```java
public static final String PROV_CLASSIFICATIONS
```

##### DESCRIPTION_ATTRIBUTE

```java
public static final String DESCRIPTION_ATTRIBUTE
```

##### PROV_ATTRIBUTES

```java
public static final String[] PROV_ATTRIBUTES
```

##### SP_ACCOUNTGROUP_BY_NAME

```java
public static final Comparator<ManagedAttribute> SP_ACCOUNTGROUP_BY_NAME
```

##### SP_ACCOUNTGROUP_BY_NATIVE_IDENTITY

```java
public static final Comparator<ManagedAttribute> SP_ACCOUNTGROUP_BY_NATIVE_IDENTITY
```

##### SP_ACCOUNTGROUP_BY_OWNER

```java
public static final Comparator<ManagedAttribute> SP_ACCOUNTGROUP_BY_OWNER
```

##### SP_ACCOUNTGROUP_BY_MODIFIED

```java
public static final Comparator<ManagedAttribute> SP_ACCOUNTGROUP_BY_MODIFIED
```

#### Constructors

##### ManagedAttribute

```java
public ManagedAttribute()
```

#### Methods

##### getApplication

```java
public Application getApplication()
```

##### getType

```java
public String getType()
```

##### getAttribute

```java
public String getAttribute()
```

##### getDisplayName

```java
public String getDisplayName()
```

##### getDisplayableName

```java
public String getDisplayableName()
```

##### getAttributes

```java
public Attributes<String,Object> getAttributes()
```

##### getAttribute

```java
public Object getAttribute(String name)
```

##### getApplicationId

```java
public String getApplicationId()
```

##### get

```java
public Object get(String name)
```

##### put

```java
public void put(String name, Object value)
```

##### getDescriptions

```java
public Map<String,String> getDescriptions()
```

##### toString

```java
public String toString()
```

**Overrides:**

- `toString` in class `Object`

##### getValue

```java
public String getValue()
```

##### getOwner

```java
public Identity getOwner()
```

##### getModified

```java
public Date getModified()
```

##### getDescription

```java
public String getDescription(Locale us)
```

### Class ProvisioningPlan

```java
public class ProvisioningPlan extends sailpoint.tools.xml.AbstractXmlObject
```

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.xml.PersistentXmlObject`

#### Constructors

##### ProvisioningPlan

```java
public ProvisioningPlan()
```

##### ProvisioningPlan

```java
public ProvisioningPlan(Map map)
```

##### ProvisioningPlan

```java
public ProvisioningPlan(ProvisioningPlan src)
```

##### ProvisioningPlan

```java
public ProvisioningPlan(ProvisioningPlan src, boolean keepRequests)
```

#### Methods

##### isIdentityPlan

```java
public boolean isIdentityPlan()
```

##### merge

```java
public void merge(ProvisioningPlan planToMerge)
```

##### merge

```java
public void merge(ProvisioningPlan planToMerge, boolean removeMatches)
```

##### add

```java
public void add(ProvisioningPlan.AccountRequest account)
```

##### add

```java
public void add(ProvisioningPlan.ObjectRequest object)
```

##### remove

```java
public void remove(ProvisioningPlan.AccountRequest account)
```

##### addRequest

```java
public void addRequest(sailpoint.object.ProvisioningPlan.AbstractRequest req)
```

##### setAccountRequests

```java
public void setAccountRequests(List<ProvisioningPlan.AccountRequest> reqs)
```

##### getAccountRequests

```java
public List<ProvisioningPlan.AccountRequest> getAccountRequests()
```

##### getObjectRequests

```java
public List<ProvisioningPlan.ObjectRequest> getObjectRequests()
```

##### setObjectRequests

```java
public void setObjectRequests(List<ProvisioningPlan.ObjectRequest> reqs)
```

##### addObjectRequest

```java
public void addObjectRequest(ProvisioningPlan.ObjectRequest request)
```

##### getAllRequests

```java
public List<sailpoint.object.ProvisioningPlan.AbstractRequest> getAllRequests()
```

##### isEmpty

```java
public boolean isEmpty()
```

##### hasRequests

```java
public boolean hasRequests()
```

##### getRequesters

```java
public List<Identity> getRequesters()
```

##### setRequesters

```java
public void setRequesters(List<Identity> _requesters)
```

##### addRequester

```java
public void addRequester(Identity requester)
```

##### getComments

```java
public String getComments()
```

##### setComments

```java
public void setComments(String c)
```

##### getFiltered

```java
public List<sailpoint.object.ProvisioningPlan.AbstractRequest> getFiltered()
```

##### setFiltered

```java
public void setFiltered(List<sailpoint.object.ProvisioningPlan.AbstractRequest> filtered)
```

##### addFiltered

```java
public void addFiltered(sailpoint.object.ProvisioningPlan.AbstractRequest request)
```

##### getSource

```java
public String getSource()
```

##### setSource

```java
public void setSource(String s)
```

##### getSourceType

```java
public String getSourceType()
```

##### setSourceType

```java
public void setSourceType(String s)
```

##### getSourceName

```java
public String getSourceName()
```

##### setSourceName

```java
public void setSourceName(String sourceName)
```

##### getSourceId

```java
public String getSourceId()
```

##### setSourceId

```java
public void setSourceId(String sourceId)
```

##### getIdentity

```java
public Identity getIdentity()
```

##### setIdentity

```java
public void setIdentity(Identity identity)
```

##### getNativeIdentity

```java
public String getNativeIdentity()
```

##### setNativeIdentity

```java
public void setNativeIdentity(String s)
```

##### getArguments

```java
public Attributes<String,Object> getArguments()
```

##### setArguments

```java
public void setArguments(Attributes<String,Object> atts)
```

##### getIntegrationData

```java
public Attributes<String,Object> getIntegrationData()
```

##### setIntegrationData

```java
public void setIntegrationData(Attributes<String,Object> integrationData)
```

##### getTargetIntegration

```java
public String getTargetIntegration()
```

##### setTargetIntegration

```java
public void setTargetIntegration(String name)
```

##### getResult

```java
public ProvisioningResult getResult()
```

##### setResult

```java
public void setResult(ProvisioningResult r)
```

##### isProvisioned

```java
public boolean isProvisioned()
```

##### setProvisioned

```java
public void setProvisioned(boolean provisioned)
```

##### getMaintenanceExpiration

```java
public long getMaintenanceExpiration()
```

##### setMaintenanceExpiration

```java
public void setMaintenanceExpiration(long l)
```

##### isIIQ

```java
public static boolean isIIQ(String app)
```

##### isIIQ

```java
public boolean isIIQ()
```

##### getTrackingId

```java
public String getTrackingId()
```

##### setTrackingId

```java
public void setTrackingId(String id)
```

##### setRequestTrackingId

```java
public void setRequestTrackingId(String id)
```

##### getXmlSourceType

```java
@Deprecated public String getXmlSourceType()
```

##### setXmlSourceType

```java
@Deprecated public void setXmlSourceType(String s)
```

##### getXmlSourceName

```java
@Deprecated public String getXmlSourceName()
```

##### setXmlSourceName

```java
@Deprecated public void setXmlSourceName(String s)
```

##### getXmlSourceId

```java
@Deprecated public String getXmlSourceId()
```

##### setXmlSourceId

```java
@Deprecated public void setXmlSourceId(String s)
```

##### getXmlStatus

```java
@Deprecated public String getXmlStatus()
```

##### setXmlStatus

```java
@Deprecated public void setXmlStatus(String status)
```

##### getXmlRequestID

```java
@Deprecated public String getXmlRequestID()
```

##### getXmlWarnings

```java
@Deprecated public List<Message> getXmlWarnings()
```

##### getXmlErrors

```java
@Deprecated public List<Message> getXmlErrors()
```

##### add

```java
public ProvisioningPlan.AccountRequest add(String appname, String identity, ProvisioningPlan.AccountRequest.Operation op)
```

##### add

```java
public ProvisioningPlan.AccountRequest add(String appname, String nativeIdentity, String attname, ProvisioningPlan.Operation op, Object value)
```

##### put

```java
public void put(String name, Object value)
```

##### get

```java
public Object get(String name)
```

##### getString

```java
public String getString(String name)
```

##### getMatchingRequest

```java
public sailpoint.object.ProvisioningPlan.AbstractRequest getMatchingRequest(sailpoint.object.ProvisioningPlan.AbstractRequest src)
```

##### getMatchingRequest

```java
public sailpoint.object.ProvisioningPlan.AbstractRequest getMatchingRequest(sailpoint.object.ProvisioningPlan.AbstractRequest src, boolean allowGeneratedId)
```

##### getMatchingRequest

```java
public <T extends sailpoint.object.ProvisioningPlan.AbstractRequest> sailpoint.object.ProvisioningPlan.AbstractRequest getMatchingRequest(List<T> requests, sailpoint.object.ProvisioningPlan.AbstractRequest src)
```

##### getMatchingRequest

```java
public <T extends sailpoint.object.ProvisioningPlan.AbstractRequest> sailpoint.object.ProvisioningPlan.AbstractRequest getMatchingRequest(List<T> requests, sailpoint.object.ProvisioningPlan.AbstractRequest src, boolean allowGeneratedId)
```

##### getMatchingAccountRequest

```java
public ProvisioningPlan.AccountRequest getMatchingAccountRequest(ProvisioningPlan.AccountRequest src)
```

##### getAccountRequests

```java
public List<ProvisioningPlan.AccountRequest> getAccountRequests(String appname)
```

##### getAccountRequests

```java
public List<ProvisioningPlan.AccountRequest> getAccountRequests(String appname, String nativeIdentity)
```

##### getAccountRequest

```java
@Deprecated public ProvisioningPlan.AccountRequest getAccountRequest(String appname)
```

##### getAccountRequest

```java
public ProvisioningPlan.AccountRequest getAccountRequest(String appname, String instance, String nativeIdentity)
```

##### getObjectRequest

```java
public ProvisioningPlan.ObjectRequest getObjectRequest(String appName, String instance, String nativeIdentity)
```

##### getIIQAccountRequest

```java
public ProvisioningPlan.AccountRequest getIIQAccountRequest()
```

##### getIDMAccountRequest

```java
public ProvisioningPlan.AccountRequest getIDMAccountRequest()
```

##### getApplicationDisplayName

```java
public static String getApplicationDisplayName(String appName)
```

##### getApplicationNames

```java
public List<String> getApplicationNames()
```

##### getNonModifyAccountRequests

```java
public List<ProvisioningPlan.AccountRequest> getNonModifyAccountRequests()
```

##### getModifyAccountRequests

```java
public List<ProvisioningPlan.AccountRequest> getModifyAccountRequests()
```

##### getAppForTargetCollector

```java
public String getAppForTargetCollector() throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### fromMap

```java
public void fromMap(Map map)
```

##### addValues

```java
public static Object addValues(Object something, Object toSomething, boolean nocase)
```

##### addValues

```java
public static Object addValues(Object something, Object toSomething)
```

##### removeValues

```java
public static Object removeValues(Object something, Object fromSomething, boolean nocase)
```

##### removeValues

```java
public static Object removeValues(Object something, Object fromSomething)
```

##### retainValues

```java
public static Object retainValues(Object something, Object fromSomething, boolean nocase)
```

##### removeAll

```java
public static void removeAll(List list, List values, boolean nocase)
```

##### retainAll

```java
public static void retainAll(List list, List values, boolean nocase)
```

##### remove

```java
public static void remove(List list, Object value, boolean nocase)
```

##### contains

```java
public static boolean contains(List list, Object value, boolean nocase)
```

##### equals

```java
public static boolean equals(Object o1, Object o2, boolean nocase)
```

##### collapse

```java
public ProvisioningPlan collapse(boolean includeNullSet)
```

##### getNormalizedStatus

```java
public String getNormalizedStatus()
```

##### resetResults

```java
public void resetResults()
```

##### add

```java
@Deprecated public void add(String appname, String attname, ProvisioningPlan.Operation op, Object value)
```

##### add

```java
@Deprecated public void add(String appname, String attname, Object value)
```

##### remove

```java
@Deprecated public void remove(String appname, String attname, Object value)
```

##### set

```java
@Deprecated public void set(String appname, String attname, Object value)
```

### Class ProvisioningPlan.AccountRequest

```java
public static class ProvisioningPlan.AccountRequest extends sailpoint.tools.xml.AbstractXmlObject
```

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.xml.PersistentXmlObject`

#### Fields

##### TYPE_ROLE

```java
public static final String TYPE_ROLE
```

##### TYPE_ENTITLEMENT

```java
public static final String TYPE_ENTITLEMENT
```

##### ATTACHMENTS

```java
public static final String ATTACHMENTS
```

##### ATTACHMENT_CONFIG_LIST

```java
public static final String ATTACHMENT_CONFIG_LIST
```

##### ATT_ALLOW_DUPLICATE_ACCOUNTS

```java
public static String ATT_ALLOW_DUPLICATE_ACCOUNTS
```

##### ATT_SELECTOR_RULE_SRC

```java
public static String ATT_SELECTOR_RULE_SRC
```

#### Constructors

##### AccountRequest

```java
public AccountRequest()
```

##### AccountRequest

```java
public AccountRequest(Map map)
```

##### AccountRequest

```java
public AccountRequest(ProvisioningPlan.AccountRequest src)
```

##### AccountRequest

```java
public AccountRequest(ProvisioningPlan.AccountRequest.Operation op, String app, String inst, String id)
```

#### Methods

##### isRoleExpansion

```java
public boolean isRoleExpansion()
```

##### setRoleExpansion

```java
public void setRoleExpansion(boolean b)
```

##### instantiate

```java
public sailpoint.object.ProvisioningPlan.AbstractRequest instantiate()
```

##### clone

```java
public ProvisioningPlan.AccountRequest clone()
```

**Overrides:**

- `clone` in class `Object`

##### hasNoAttributesOrPermissions

```java
public boolean hasNoAttributesOrPermissions()
```

##### cloneAccountProperties

```java
public void cloneAccountProperties(ProvisioningPlan.AccountRequest src)
```

##### setOperation

```java
public void setOperation(ProvisioningPlan.AccountRequest.Operation op)
```

##### getOperation

```java
public ProvisioningPlan.AccountRequest.Operation getOperation()
```

##### isAccountRequest

```java
public boolean isAccountRequest()
```

##### getXmlRequestID

```java
@Deprecated public String getXmlRequestID()
```

##### getArgs

```java
@Deprecated public Attributes<String,Object> getArgs()
```

##### setArgs

```java
@Deprecated public void setArgs(Attributes<String,Object> atts)
```

##### expandRequest

```java
public List<ProvisioningPlan.AccountRequest> expandRequest()
```

##### clone

```java
public void clone(sailpoint.object.ProvisioningPlan.AbstractRequest src)
```

##### clone

```java
public void clone(sailpoint.object.ProvisioningPlan.AbstractRequest src, boolean cloneResultErrors)
```

##### cloneRequest

```java
public sailpoint.object.ProvisioningPlan.AbstractRequest cloneRequest()
```

##### cloneRequest

```java
public sailpoint.object.ProvisioningPlan.AbstractRequest cloneRequest(boolean cloneResultErrors)
```

##### cloneRequestProperties

```java
public void cloneRequestProperties(sailpoint.object.ProvisioningPlan.AbstractRequest src)
```

##### cloneRequestProperties

```java
public void cloneRequestProperties(sailpoint.object.ProvisioningPlan.AbstractRequest src, boolean cloneResultErrors)
```

##### add

```java
public void add(ProvisioningPlan.GenericRequest req)
```

##### addAll

```java
public void addAll(Collection<? extends ProvisioningPlan.GenericRequest> reqs)
```

##### remove

```java
public void remove(ProvisioningPlan.GenericRequest req)
```

##### isEmpty

```java
public boolean isEmpty()
```

##### collapse

```java
public sailpoint.object.ProvisioningPlan.AbstractRequest collapse(boolean includeNullSet)
```

##### getApplication

```java
public String getApplication()
```

##### getApplicationName

```java
public String getApplicationName()
```

##### setApplication

```java
public void setApplication(String s)
```

##### getUnmappedApplication

```java
public String getUnmappedApplication()
```

##### setUnmappedApplication

```java
public void setUnmappedApplication(String s)
```

##### getInstance

```java
public String getInstance()
```

##### setInstance

```java
public void setInstance(String instance)
```

##### getType

```java
public String getType()
```

##### setType

```java
public void setType(String s)
```

##### getNativeIdentity

```java
public String getNativeIdentity()
```

##### setNativeIdentity

```java
public void setNativeIdentity(String id)
```

##### getSourceRole

```java
public String getSourceRole()
```

##### setSourceRole

```java
public void setSourceRole(String s)
```

##### getAccountSelectorRule

```java
public sailpoint.object.Rule getAccountSelectorRule()
```

##### setAccountSelectorRule

```java
public void setAccountSelectorRule(sailpoint.object.Rule rule)
```

##### setOp

```java
public void setOp(ProvisioningPlan.ObjectOperation op)
```

##### getOp

```java
public ProvisioningPlan.ObjectOperation getOp()
```

##### getArguments

```java
public Attributes<String,Object> getArguments()
```

##### getArgument

```java
public Object getArgument(String name)
```

##### addArgument

```java
public void addArgument(String key, Object value)
```

##### setArguments

```java
public void setArguments(Attributes<String,Object> atts)
```

##### getAttributeRequests

```java
public List<ProvisioningPlan.AttributeRequest> getAttributeRequests()
```

##### setAttributeRequests

```java
public void setAttributeRequests(List<ProvisioningPlan.AttributeRequest> reqs)
```

##### getPermissionRequests

```java
public List<ProvisioningPlan.PermissionRequest> getPermissionRequests()
```

##### setPermissionRequests

```java
public void setPermissionRequests(List<ProvisioningPlan.PermissionRequest> reqs)
```

##### getTrackingId

```java
public String getTrackingId()
```

##### setTrackingId

```java
public void setTrackingId(String trackingId)
```

##### getTargetIntegration

```java
public String getTargetIntegration()
```

##### setTargetIntegration

```java
public void setTargetIntegration(String name)
```

##### getResult

```java
public ProvisioningResult getResult()
```

##### setResult

```java
public void setResult(ProvisioningResult r)
```

##### isCleanable

```java
public boolean isCleanable()
```

##### setCleanable

```java
public void setCleanable(boolean b)
```

##### getAssignmentIds

```java
public String getAssignmentIds()
```

##### setAssignmentIds

```java
public void setAssignmentIds(String ids)
```

##### getAssignmentIdList

```java
public List<String> getAssignmentIdList()
```

##### addAssignmentIds

```java
public void addAssignmentIds(String ids)
```

##### hasAssignmentId

```java
public boolean hasAssignmentId(String id)
```

##### getComments

```java
public String getComments()
```

##### setComments

```java
public void setComments(String c)
```

##### put

```java
public void put(String name, Object value)
```

##### get

```java
public Object get(String name)
```

##### getString

```java
public String getString(String name)
```

##### isTargetMatch

```java
public boolean isTargetMatch(sailpoint.object.ProvisioningPlan.AbstractRequest other)
```

##### isMatch

```java
public boolean isMatch(sailpoint.object.ProvisioningPlan.AbstractRequest other)
```

##### isAttributesMatch

```java
public boolean isAttributesMatch(sailpoint.object.ProvisioningPlan.AbstractRequest other)
```

##### getAttributeRequest

```java
public ProvisioningPlan.AttributeRequest getAttributeRequest(String name)
```

##### getAttributeRequest

```java
public ProvisioningPlan.AttributeRequest getAttributeRequest(String name, Object value)
```

##### getAttributeRequests

```java
public List<ProvisioningPlan.AttributeRequest> getAttributeRequests(String name)
```

##### getPermissionRequest

```java
public ProvisioningPlan.PermissionRequest getPermissionRequest(String target)
```

##### getPermissionRequests

```java
public List<ProvisioningPlan.PermissionRequest> getPermissionRequests(String target)
```

##### hasMultipleAttributesOrPermissions

```java
public boolean hasMultipleAttributesOrPermissions()
```

##### containsTargetCollector

```java
public boolean containsTargetCollector()
```

##### getRequest

```java
public <T extends ProvisioningPlan.GenericRequest> T getRequest(List<T> reqs, String name)
```

##### getRequest

```java
public <T extends ProvisioningPlan.GenericRequest> T getRequest(List<T> reqs, String name, Object value)
```

##### isGroupRequest

```java
public boolean isGroupRequest()
```

##### fromMap

```java
public void fromMap(Map map)
```

##### getTargetCollector

```java
public String getTargetCollector() throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

### Class ProvisioningPlan.AttributeRequest

```java
public static class ProvisioningPlan.AttributeRequest extends ProvisioningPlan.GenericRequest
```

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.xml.PersistentXmlObject`

#### Fields

##### ATT_DEASSIGN_ENTITLEMENTS

```java
public static final String ATT_DEASSIGN_ENTITLEMENTS
```

##### ATT_PREFER_REMOVE_OVER_RETAIN

```java
public static final String ATT_PREFER_REMOVE_OVER_RETAIN
```

#### Constructors

##### AttributeRequest

```java
public AttributeRequest()
```

##### AttributeRequest

```java
public AttributeRequest(Map map)
```

##### AttributeRequest

```java
public AttributeRequest(String name, Object value)
```

##### AttributeRequest

```java
public AttributeRequest(String name, ProvisioningPlan.Operation op, Object value)
```

##### AttributeRequest

```java
public AttributeRequest(String name, ProvisioningPlan.Operation op, Object value, String assignmentId)
```

##### AttributeRequest

```java
public AttributeRequest(ProvisioningPlan.AttributeRequest src)
```

#### Methods

##### isSecret

```java
public boolean isSecret()
```

**Specified by:**

- `isSecret` in class `ProvisioningPlan.GenericRequest`

##### instantiate

```java
public ProvisioningPlan.GenericRequest instantiate()
```

**Specified by:**

- `instantiate` in class `ProvisioningPlan.GenericRequest`

##### fromMap

```java
public void fromMap(Map map)
```

### Class ProvisioningPlan.GenericRequest

```java
public abstract static class ProvisioningPlan.GenericRequest extends sailpoint.tools.xml.AbstractXmlObject
```

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.xml.PersistentXmlObject`

#### Constructors

##### GenericRequest

```java
public GenericRequest()
```

##### GenericRequest

```java
public GenericRequest(ProvisioningPlan.GenericRequest src)
```

#### Methods

##### instantiate

```java
public abstract ProvisioningPlan.GenericRequest instantiate()
```

##### clone

```java
public void clone(ProvisioningPlan.GenericRequest src)
```

##### clone

```java
public ProvisioningPlan.GenericRequest clone()
```

**Overrides:**

- `clone` in class `Object`

##### getName

```java
public String getName()
```

##### setName

```java
public void setName(String s)
```

##### getUnmappedName

```java
public String getUnmappedName()
```

##### setUnmappedName

```java
public void setUnmappedName(String s)
```

##### getDisplayValue

```java
public String getDisplayValue()
```

##### setDisplayValue

```java
public void setDisplayValue(String val)
```

##### getValue

```java
public Object getValue()
```

##### setValue

```java
public void setValue(Object o)
```

##### getOp

```java
public ProvisioningPlan.Operation getOp()
```

##### setOp

```java
public void setOp(ProvisioningPlan.Operation op)
```

##### getTargetCollector

```java
public String getTargetCollector()
```

##### setTargetCollector

```java
public void setTargetCollector(String targetCollector)
```

##### getOperation

```java
public ProvisioningPlan.Operation getOperation()
```

##### setOperation

```java
public void setOperation(ProvisioningPlan.Operation op)
```

##### getTrackingId

```java
public String getTrackingId()
```

##### setTrackingId

```java
public void setTrackingId(String id)
```

##### getResult

```java
public ProvisioningResult getResult()
```

##### setResult

```java
public void setResult(ProvisioningResult r)
```

##### addValues

```java
public void addValues(Object something, boolean nocase)
```

##### removeValues

```java
public void removeValues(Object something, boolean nocase)
```

##### retainValues

```java
public void retainValues(Object something, boolean nocase)
```

##### setArguments

```java
public void setArguments(Attributes<String,Object> atts)
```

##### setArgs

```java
public void setArgs(Attributes<String,Object> atts)
```

##### getArgs

```java
public Attributes<String,Object> getArgs()
```

##### getArguments

```java
public Attributes<String,Object> getArguments()
```

##### hasTargetCollector

```java
public boolean hasTargetCollector()
```

##### put

```java
public void put(String name, Object value)
```

##### get

```java
public Object get(String name)
```

##### remove

```java
public Object remove(String name)
```

##### getBoolean

```java
public boolean getBoolean(String name)
```

##### getString

```java
public String getString(String name)
```

##### setAddDate

```java
public void setAddDate(Date d)
```

##### setRemoveDate

```java
public void setRemoveDate(Date d)
```

##### getComments

```java
public String getComments()
```

##### setComments

```java
public void setComments(String c)
```

##### setLinkEdit

```java
public void setLinkEdit(boolean b)
```

##### setAssignment

```java
public void setAssignment(boolean b)
```

##### isSecret

```java
public abstract boolean isSecret()
```

##### setAssignmentId

```java
public void setAssignmentId(String id)
```

##### getAssignmentId

```java
public String getAssignmentId()
```

##### hashCode

```java
public int hashCode()
```

**Overrides:**

- `hashCode` in class `Object`

##### equals

```java
public boolean equals(Object o)
```

**Overrides:**

- `equals` in class `Object`

##### collapse

```java
public ProvisioningPlan.GenericRequest collapse(boolean includeNullSet)
```

### Class ProvisioningPlan.ObjectRequest

```java
public static class ProvisioningPlan.ObjectRequest extends sailpoint.tools.xml.AbstractXmlObject
```

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.xml.PersistentXmlObject`

#### Fields

##### ATT_OBJ_REQ_NO_PROVISIONING

```java
public static String ATT_OBJ_REQ_NO_PROVISIONING
```

##### ATT_ALLOW_DUPLICATE_ACCOUNTS

```java
public static String ATT_ALLOW_DUPLICATE_ACCOUNTS
```

##### ATT_SELECTOR_RULE_SRC

```java
public static String ATT_SELECTOR_RULE_SRC
```

#### Constructors

##### ObjectRequest

```java
public ObjectRequest()
```

##### ObjectRequest

```java
public ObjectRequest(Map map)
```

##### ObjectRequest

```java
public ObjectRequest(ProvisioningPlan.ObjectRequest src)
```

#### Methods

##### instantiate

```java
public sailpoint.object.ProvisioningPlan.AbstractRequest instantiate()
```

##### clone

```java
public ProvisioningPlan.ObjectRequest clone()
```

**Overrides:**

- `clone` in class `Object`

##### setTargetClass

```java
@Deprecated public void setTargetClass(String clazz)
```

##### getTargetClass

```java
@Deprecated public String getTargetClass()
```

##### setTargetId

```java
@Deprecated public void setTargetId(String targetId)
```

##### getTargetId

```java
@Deprecated public String getTargetId()
```

##### setTargetName

```java
@Deprecated public void setTargetName(String targetName)
```

##### getTargetName

```java
@Deprecated public String getTargetName()
```

##### hasNoAttributesOrPermissions

```java
public boolean hasNoAttributesOrPermissions()
```

##### expandRequest

```java
public List<ProvisioningPlan.ObjectRequest> expandRequest()
```

##### isGroupRequest

```java
public boolean isGroupRequest()
```

##### isMatch

```java
public boolean isMatch(sailpoint.object.ProvisioningPlan.AbstractRequest other)
```

##### clone

```java
public void clone(sailpoint.object.ProvisioningPlan.AbstractRequest src)
```

##### clone

```java
public void clone(sailpoint.object.ProvisioningPlan.AbstractRequest src, boolean cloneResultErrors)
```

##### cloneRequest

```java
public sailpoint.object.ProvisioningPlan.AbstractRequest cloneRequest()
```

##### cloneRequest

```java
public sailpoint.object.ProvisioningPlan.AbstractRequest cloneRequest(boolean cloneResultErrors)
```

##### cloneRequestProperties

```java
public void cloneRequestProperties(sailpoint.object.ProvisioningPlan.AbstractRequest src)
```

##### cloneRequestProperties

```java
public void cloneRequestProperties(sailpoint.object.ProvisioningPlan.AbstractRequest src, boolean cloneResultErrors)
```

##### add

```java
public void add(ProvisioningPlan.GenericRequest req)
```

##### addAll

```java
public void addAll(Collection<? extends ProvisioningPlan.GenericRequest> reqs)
```

##### remove

```java
public void remove(ProvisioningPlan.GenericRequest req)
```

##### isEmpty

```java
public boolean isEmpty()
```

##### collapse

```java
public sailpoint.object.ProvisioningPlan.AbstractRequest collapse(boolean includeNullSet)
```

##### getApplication

```java
public String getApplication()
```

##### getApplicationName

```java
public String getApplicationName()
```

##### setApplication

```java
public void setApplication(String s)
```

##### getUnmappedApplication

```java
public String getUnmappedApplication()
```

##### setUnmappedApplication

```java
public void setUnmappedApplication(String s)
```

##### getInstance

```java
public String getInstance()
```

##### setInstance

```java
public void setInstance(String instance)
```

##### getType

```java
public String getType()
```

##### setType

```java
public void setType(String s)
```

##### getNativeIdentity

```java
public String getNativeIdentity()
```

##### setNativeIdentity

```java
public void setNativeIdentity(String id)
```

##### getSourceRole

```java
public String getSourceRole()
```

##### setSourceRole

```java
public void setSourceRole(String s)
```

##### getAccountSelectorRule

```java
public sailpoint.object.Rule getAccountSelectorRule()
```

##### setAccountSelectorRule

```java
public void setAccountSelectorRule(sailpoint.object.Rule rule)
```

##### setOp

```java
public void setOp(ProvisioningPlan.ObjectOperation op)
```

##### getOp

```java
public ProvisioningPlan.ObjectOperation getOp()
```

##### getArguments

```java
public Attributes<String,Object> getArguments()
```

##### getArgument

```java
public Object getArgument(String name)
```

##### addArgument

```java
public void addArgument(String key, Object value)
```

##### setArguments

```java
public void setArguments(Attributes<String,Object> atts)
```

##### getAttributeRequests

```java
public List<ProvisioningPlan.AttributeRequest> getAttributeRequests()
```

##### setAttributeRequests

```java
public void setAttributeRequests(List<ProvisioningPlan.AttributeRequest> reqs)
```

##### getPermissionRequests

```java
public List<ProvisioningPlan.PermissionRequest> getPermissionRequests()
```

##### setPermissionRequests

```java
public void setPermissionRequests(List<ProvisioningPlan.PermissionRequest> reqs)
```

##### getTrackingId

```java
public String getTrackingId()
```

##### setTrackingId

```java
public void setTrackingId(String trackingId)
```

##### getTargetIntegration

```java
public String getTargetIntegration()
```

##### setTargetIntegration

```java
public void setTargetIntegration(String name)
```

##### getResult

```java
public ProvisioningResult getResult()
```

##### setResult

```java
public void setResult(ProvisioningResult r)
```

##### isCleanable

```java
public boolean isCleanable()
```

##### setCleanable

```java
public void setCleanable(boolean b)
```

##### getAssignmentIds

```java
public String getAssignmentIds()
```

##### setAssignmentIds

```java
public void setAssignmentIds(String ids)
```

##### getAssignmentIdList

```java
public List<String> getAssignmentIdList()
```

##### addAssignmentIds

```java
public void addAssignmentIds(String ids)
```

##### hasAssignmentId

```java
public boolean hasAssignmentId(String id)
```

##### getComments

```java
public String getComments()
```

##### setComments

```java
public void setComments(String c)
```

##### put

```java
public void put(String name, Object value)
```

##### get

```java
public Object get(String name)
```

##### getString

```java
public String getString(String name)
```

##### isTargetMatch

```java
public boolean isTargetMatch(sailpoint.object.ProvisioningPlan.AbstractRequest other)
```

##### isAttributesMatch

```java
public boolean isAttributesMatch(sailpoint.object.ProvisioningPlan.AbstractRequest other)
```

##### getAttributeRequest

```java
public ProvisioningPlan.AttributeRequest getAttributeRequest(String name)
```

##### getAttributeRequest

```java
public ProvisioningPlan.AttributeRequest getAttributeRequest(String name, Object value)
```

##### getAttributeRequests

```java
public List<ProvisioningPlan.AttributeRequest> getAttributeRequests(String name)
```

##### getPermissionRequest

```java
public ProvisioningPlan.PermissionRequest getPermissionRequest(String target)
```

##### getPermissionRequests

```java
public List<ProvisioningPlan.PermissionRequest> getPermissionRequests(String target)
```

##### hasMultipleAttributesOrPermissions

```java
public boolean hasMultipleAttributesOrPermissions()
```

##### containsTargetCollector

```java
public boolean containsTargetCollector()
```

##### getRequest

```java
public <T extends ProvisioningPlan.GenericRequest> T getRequest(List<T> reqs, String name)
```

##### getRequest

```java
public <T extends ProvisioningPlan.GenericRequest> T getRequest(List<T> reqs, String name, Object value)
```

##### isAccountRequest

```java
public boolean isAccountRequest()
```

##### fromMap

```java
public void fromMap(Map map)
```

##### getTargetCollector

```java
public String getTargetCollector() throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

### Class ProvisioningPlan.PermissionRequest

```java
public static class ProvisioningPlan.PermissionRequest extends ProvisioningPlan.GenericRequest
```

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.xml.PersistentXmlObject`

#### Constructors

##### PermissionRequest

```java
public PermissionRequest()
```

##### PermissionRequest

```java
public PermissionRequest(Map src)
```

##### PermissionRequest

```java
public PermissionRequest(String target, String rights)
```

##### PermissionRequest

```java
public PermissionRequest(String target, ProvisioningPlan.Operation op, String rights)
```

##### PermissionRequest

```java
public PermissionRequest(String target, ProvisioningPlan.Operation op, List<String> rights)
```

##### PermissionRequest

```java
public PermissionRequest(String target, ProvisioningPlan.Operation op, List<String> rights, String targetCollector)
```

##### PermissionRequest

```java
public PermissionRequest(ProvisioningPlan.PermissionRequest src)
```

#### Methods

##### instantiate

```java
public ProvisioningPlan.GenericRequest instantiate()
```

**Specified by:**

- `instantiate` in class `ProvisioningPlan.GenericRequest`

##### getTarget

```java
public String getTarget()
```

##### setTarget

```java
public void setTarget(String s)
```

##### getRights

```java
public String getRights()
```

##### setRights

```java
public void setRights(String s)
```

##### getRightsList

```java
public List<String> getRightsList()
```

##### getRightsListClone

```java
public List<String> getRightsListClone()
```

##### setRightsList

```java
public void setRightsList(List<String> list)
```

##### toMap

```java
public Map toMap()
```

##### fromMap

```java
public void fromMap(Map map)
```

##### isSecret

```java
public boolean isSecret()
```

**Specified by:**

- `isSecret` in class `ProvisioningPlan.GenericRequest`

### Class ProvisioningResult

```java
public class ProvisioningResult extends Object
```

#### Fields

##### STATUS_QUEUED

```java
public static final String STATUS_QUEUED
```

##### STATUS_COMMITTED

```java
public static final String STATUS_COMMITTED
```

##### STATUS_FAILED

```java
public static final String STATUS_FAILED
```

##### STATUS_RETRY

```java
public static final String STATUS_RETRY
```

#### Constructors

##### ProvisioningResult

```java
public ProvisioningResult()
```

#### Methods

##### getTargetIntegration

```java
public String getTargetIntegration()
```

##### setTargetIntegration

```java
public void setTargetIntegration(String s)
```

##### getStatus

```java
public String getStatus()
```

##### setStatus

```java
public void setStatus(String s)
```

##### getObject

```java
public ResourceObject getObject()
```

##### addError

```java
public void addError(String s)
```

This method adds the provided string as an error to the ProvisioningResult

**Parameters:**

- `s` - the error message to add to the ProvisioningResult

##### addWarning

```java
public void addWarning(String s)
```

This method adds the provided string as a warning to the ProvisioningResult

**Parameters:**

- `s` - the warning message to add to the ProvisioningResult

### Class QueryOptions

```java
public class QueryOptions extends Object
```

#### Constructors

##### QueryOptions

```java
public QueryOptions()
```

#### Methods

##### addFilter

```java
public QueryOptions addFilter(Filter f)
```

##### add

```java
public QueryOptions add(Filter... res)
```

##### setOrderBy

```java
public QueryOptions setOrderBy(String name)
```

##### setOrderAscending

```java
public QueryOptions setOrderAscending(boolean b)
```

##### setDistinct

```java
public void setDistinct(boolean b)
```

##### setResultLimit

```java
public QueryOptions setResultLimit(int limit)
```

##### getFirstRow

```java
public int getFirstRow()
```

##### addOrdering

```java
public QueryOptions addOrdering(String name, boolean ascending)
```

##### getFilters

```java
public List<Filter> getFilters()
```

##### setFilters

```java
public void setFilters(List<Filter> filters)
```

##### toString

```java
public String toString()
```

**Overrides:**

- `toString` in class `Object`

##### setCacheResults

```java
public void setCacheResults(boolean b)
```

### Class QueryOptions.Ordering

```java
public static class QueryOptions.Ordering extends Object
```

**Enclosing class:**

- QueryOptions

#### Constructors

##### Ordering

```java
public Ordering(String column, boolean ascending, boolean ignoreCase)
```

##### Ordering

```java
public Ordering(String column, boolean ascending)
```

#### Methods

##### getColumn

```java
public String getColumn()
```

##### setColumn

```java
public void setColumn(String column)
```

##### isAscending

```java
public boolean isAscending()
```

##### setAscending

```java
public void setAscending(boolean ascending)
```

##### isIgnoreCase

```java
public boolean isIgnoreCase()
```

##### toString

```java
public String toString()
```

**Overrides:**

- `toString` in class `Object`

### Class ResourceObject

```java
public class ResourceObject extends Object
```

A representation of account data that has been aggregated. Use this as a basis to determine correlation linkages with a specific identity.

#### Constructors

##### ResourceObject

```java
public ResourceObject()
```

#### Methods

##### getIdentity

```java
public String getIdentity()
```

**Returns:**

- the identity string representation of the resource object

##### getStringAttribute

```java
public String getStringAttribute(String name)
```

Get the attribute value provided as a string

**Parameters:**

- `name` - The name of the attribute to retrieve

**Returns:**

- the string value of the given attribute name

##### getString

```java
public String getString(String name)
```

Get the attribute value provided as a string

**Parameters:**

- `name` - The name of the attribute

**Returns:**

- the string value of the given attribute name

##### setAttribute

```java
public void setAttribute(String key, Object value)
```

**Parameters:**

- `key` - The name of the attribute to set
- `value` - The value to apply to the given key

### Class RoleAssignment

```java
public class RoleAssignment extends Object
```

#### Constructors

##### RoleAssignment

```java
public RoleAssignment()
```

#### Methods

##### getRoleId

```java
public String getRoleId()
```

##### getRoleName

```java
public String getRoleName()
```

### Class Schema

```java
public class Schema extends sailpoint.object.SailPointObject
```

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.xml.PersistentXmlObject`, `sailpoint.tools.xml.XMLReferenceTarget`

#### Constructors

##### Schema

```java
public Schema()
```

#### Methods

##### getObjectType

```java
public String getObjectType()
```

Get the schema type can be either **group**(entitlement) or **account**

**Returns:**

- the string value of the schema type

##### getNativeObjectType

```java
public String getNativeObjectType()
```

Get the native object type of the schema.

**Returns:**

- the native object type

##### getAttributes

```java
public List<AttributeDefinition> getAttributes()
```

Get a list of attributes associated with the schema

**Returns:**

- the list of attributes

##### getDisplayAttribute

```java
public String getDisplayAttribute()
```

Get the displayable attribute of the schema. This corresponds to the **Account Name** in the UI under Connections -> Source -> Import Data -> Account Schema

**Returns:**

- the display attribute of the schema.

##### getIdentityAttribute

```java
public String getIdentityAttribute()
```

Get the id of the schema. This corresponds to the **Account ID** in the UI under Connections -> Source -> Import Data -> Account Schema

**Returns:**

- the id attribute of the schema

##### getAttributeDefinition

```java
public AttributeDefinition getAttributeDefinition(String name)
```

Get an attribute definition given the attribute name in the schema.

**Parameters:**

- `name` - the name of the schema attribute

**Returns:**

- the definition of the attribute

##### getEntitlementAttributeNames

```java
public List<String> getEntitlementAttributeNames()
```

Get a list of entitlement attribute names. This corresponds to the attributes marked as entitlements in the UI under Connections -> Source -> Import Data -> Account Schema

**Returns:**

- a list of entitlement names

##### getEntitlementAttributes

```java
public List<AttributeDefinition> getEntitlementAttributes()
```

Get a list of entitlement attributes. This corresponds to the attributes marked as entitlements in the UI under Connections -> Source -> Import Data -> Account Schema

**Returns:**

- a list of entitlement attributes

### Enum Filter.BooleanOperation

```java
public static enum Filter.BooleanOperation extends Enum<Filter.BooleanOperation>
```

**All Implemented Interfaces:**

- `Serializable`, `Comparable<Filter.BooleanOperation>`

#### Methods

##### values

```java
public static Filter.BooleanOperation[] values()
```

Returns an array containing the constants of this enum type, in the order they are declared.

**Returns:**

- an array containing the constants of this enum type, in the order they are declared

##### valueOf

```java
public static Filter.BooleanOperation valueOf(String name)
```

Returns the enum constant of this type with the specified name. The string must match _exactly_ an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters:**

- `name` - the name of the enum constant to be returned.

**Returns:**

- the enum constant with the specified name

**Throws:**

- `IllegalArgumentException` - if this enum type has no constant with the specified name
- `NullPointerException` - if the argument is null

### Enum Filter.LogicalOperation

```java
public static enum Filter.LogicalOperation extends Enum<Filter.LogicalOperation>
```

**All Implemented Interfaces:**

- `Serializable`, `Comparable<Filter.LogicalOperation>`

#### Methods

##### values

```java
public static Filter.LogicalOperation[] values()
```

Returns an array containing the constants of this enum type, in the order they are declared.

**Returns:**

- an array containing the constants of this enum type, in the order they are declared

##### valueOf

```java
public static Filter.LogicalOperation valueOf(String name)
```

Returns the enum constant of this type with the specified name. The string must match _exactly_ an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters:**

- `name` - the name of the enum constant to be returned.

**Returns:**

- the enum constant with the specified name

**Throws:**

- `IllegalArgumentException` - if this enum type has no constant with the specified name
- `NullPointerException` - if the argument is null

##### getStringRepresentation

```java
public String getStringRepresentation()
```

##### getDisplayName

```java
public String getDisplayName()
```

##### getInverseOperation

```java
public Filter.LogicalOperation getInverseOperation()
```

### Enum Filter.MatchMode

```java
public static enum Filter.MatchMode extends Enum<Filter.MatchMode>
```

An enumeration that describes how to match strings in a 'like' filter.

**All Implemented Interfaces:**

- `Serializable`, `Comparable<Filter.MatchMode>`

#### Methods

##### values

```java
public static Filter.MatchMode[] values()
```

Returns an array containing the constants of this enum type, in the order they are declared.

**Returns:**

- an array containing the constants of this enum type, in the order they are declared

##### valueOf

```java
public static Filter.MatchMode valueOf(String name)
```

Returns the enum constant of this type with the specified name. The string must match _exactly_ an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters:**

- `name` - the name of the enum constant to be returned.

**Returns:**

- the enum constant with the specified name

**Throws:**

- `IllegalArgumentException` - if this enum type has no constant with the specified name
- `NullPointerException` - if the argument is null

##### toMatchString

```java
public abstract String toMatchString(String value, String wildcard)
```

Convert the given value into a match string using the given wildcard.

**Parameters:**

- `value` - The value for which to retrieve the match string.
- `wildcard` - The wildcard to use.

**Returns:**

- A match string of the given value using the given wildcard.

### Enum Filter.ValueEscapeStyle

```java
public static enum Filter.ValueEscapeStyle extends Enum<Filter.ValueEscapeStyle>
```

**All Implemented Interfaces:**

- `Serializable`, `Comparable<Filter.ValueEscapeStyle>`

#### Methods

##### values

```java
public static Filter.ValueEscapeStyle[] values()
```

Returns an array containing the constants of this enum type, in the order they are declared.

**Returns:**

- an array containing the constants of this enum type, in the order they are declared

##### valueOf

```java
public static Filter.ValueEscapeStyle valueOf(String name)
```

Returns the enum constant of this type with the specified name. The string must match _exactly_ an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters:**

- `name` - the name of the enum constant to be returned.

**Returns:**

- the enum constant with the specified name

**Throws:**

- `IllegalArgumentException` - if this enum type has no constant with the specified name
- `NullPointerException` - if the argument is null

### Enum ManagedAttribute.Type

```java
public static enum ManagedAttribute.Type extends Enum<ManagedAttribute.Type> implements sailpoint.tools.Localizable
```

**All Implemented Interfaces:**

- `Serializable`, `Comparable<ManagedAttribute.Type>`, `sailpoint.tools.Localizable`

#### Methods

##### values

```java
public static ManagedAttribute.Type[] values()
```

Returns an array containing the constants of this enum type, in the order they are declared.

**Returns:**

- an array containing the constants of this enum type, in the order they are declared

##### valueOf

```java
public static ManagedAttribute.Type valueOf(String name)
```

Returns the enum constant of this type with the specified name. The string must match _exactly_ an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters:**

- `name` - the name of the enum constant to be returned.

**Returns:**

- the enum constant with the specified name

**Throws:**

- `IllegalArgumentException` - if this enum type has no constant with the specified name
- `NullPointerException` - if the argument is null

##### getMessageKey

```java
public String getMessageKey()
```

##### getLocalizedMessage

```java
public String getLocalizedMessage()
```

Description copied from interface: `sailpoint.tools.Localizable`

**Specified by:**

- `getLocalizedMessage` in interface `sailpoint.tools.Localizable`

**Returns:**

- localized message text.

##### getLocalizedMessage

```java
public String getLocalizedMessage(Locale locale, TimeZone timezone)
```

Description copied from interface: `sailpoint.tools.Localizable`

**Specified by:**

- `getLocalizedMessage` in interface `sailpoint.tools.Localizable`

**Parameters:**

- `locale` - Locale to use. If null the default locale is used.
- `timezone` - TimeZone to use. If null the server timezone is used.

**Returns:**

- localized message text.

### Enum ProvisioningPlan.AccountRequest.Operation

```java
public static enum ProvisioningPlan.AccountRequest.Operation extends Enum<ProvisioningPlan.AccountRequest.Operation>
```

**All Implemented Interfaces:**

- `Serializable`, `Comparable<ProvisioningPlan.AccountRequest.Operation>`

#### Methods

##### values

```java
public static ProvisioningPlan.AccountRequest.Operation[] values()
```

Returns an array containing the constants of this enum type, in the order they are declared.

**Returns:**

- an array containing the constants of this enum type, in the order they are declared

##### valueOf

```java
public static ProvisioningPlan.AccountRequest.Operation valueOf(String name)
```

Returns the enum constant of this type with the specified name. The string must match _exactly_ an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters:**

- `name` - the name of the enum constant to be returned.

**Returns:**

- the enum constant with the specified name

**Throws:**

- `IllegalArgumentException` - if this enum type has no constant with the specified name
- `NullPointerException` - if the argument is null

### Enum ProvisioningPlan.ObjectOperation

```java
public static enum ProvisioningPlan.ObjectOperation extends Enum<ProvisioningPlan.ObjectOperation>
```

**All Implemented Interfaces:**

- `Serializable`, `Comparable<ProvisioningPlan.ObjectOperation>`

#### Methods

##### values

```java
public static ProvisioningPlan.ObjectOperation[] values()
```

Returns an array containing the constants of this enum type, in the order they are declared.

**Returns:**

- an array containing the constants of this enum type, in the order they are declared

##### valueOf

```java
public static ProvisioningPlan.ObjectOperation valueOf(String name)
```

Returns the enum constant of this type with the specified name. The string must match _exactly_ an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters:**

- `name` - the name of the enum constant to be returned.

**Returns:**

- the enum constant with the specified name

**Throws:**

- `IllegalArgumentException` - if this enum type has no constant with the specified name
- `NullPointerException` - if the argument is null

### Enum ProvisioningPlan.Operation

```java
public static enum ProvisioningPlan.Operation extends Enum<ProvisioningPlan.Operation>
```

**All Implemented Interfaces:**

- `Serializable`, `Comparable<ProvisioningPlan.Operation>`

#### Methods

##### values

```java
public static ProvisioningPlan.Operation[] values()
```

Returns an array containing the constants of this enum type, in the order they are declared.

**Returns:**

- an array containing the constants of this enum type, in the order they are declared

##### valueOf

```java
public static ProvisioningPlan.Operation valueOf(String name)
```

Returns the enum constant of this type with the specified name. The string must match _exactly_ an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters:**

- `name` - the name of the enum constant to be returned.

**Returns:**

- the enum constant with the specified name

**Throws:**

- `IllegalArgumentException` - if this enum type has no constant with the specified name
- `NullPointerException` - if the argument is null

### Interface Filter.FilterVisitor

```java
public static interface Filter.FilterVisitor
```

Visitor interface that is accepted by filters to perform various operations. It is the responsibility of the visitor implementation to iterate through children on composite operations.

**All Known Implementing Classes:**

- `Filter.BaseFilterVisitor`

#### Methods

##### visitAnd

```java
void visitAnd(Filter.CompositeFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitOr

```java
void visitOr(Filter.CompositeFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitNot

```java
void visitNot(Filter.CompositeFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitEQ

```java
void visitEQ(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitNE

```java
void visitNE(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitLT

```java
void visitLT(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitGT

```java
void visitGT(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitLE

```java
void visitLE(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitGE

```java
void visitGE(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitIn

```java
void visitIn(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitContainsAll

```java
void visitContainsAll(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitLike

```java
void visitLike(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitNotNull

```java
void visitNotNull(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitIsNull

```java
void visitIsNull(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitIsEmpty

```java
void visitIsEmpty(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitJoin

```java
void visitJoin(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitCollectionCondition

```java
void visitCollectionCondition(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

##### visitSubquery

```java
void visitSubquery(Filter.LeafFilter filter) throws sailpoint.tools.GeneralException
```

**Throws:**

- `sailpoint.tools.GeneralException`

## sailpoint.rule

### Class Account

```java
public class Account extends Object
```

Definition of an Account interface available to Rule implementors.

#### Constructors

##### Account

```java
public Account()
```

#### Methods

##### getId

```java
public String getId()
```

This is the unique identifier for the account within the context of the source.

**Returns:**

- The id of the account.

##### getNativeIdentity

```java
public String getNativeIdentity()
```

Gets the native identity of the account.

**Returns:**

- The native identity.

##### getUuid

```java
public String getUuid()
```

Gets the UUID of the account.

**Returns:**

- The UUID or null if does not exist.

##### getSourceId

```java
public String getSourceId()
```

Gets the id of the source the account is on.

**Returns:**

- The source id.

##### getIdentityId

```java
public String getIdentityId()
```

Gets the id of the identity that owns the source.

**Returns:**

- The identity id.

##### getAttributes

```java
public Map<String,Object> getAttributes()
```

Gets the raw attributes of the account.

**Returns:**

- The attributes.

##### isAuthoritative

```java
public boolean isAuthoritative()
```

Determines whether or not the account is authoritative.

**Returns:**

- True if authoritative, false otherwise.

##### getDescription

```java
public String getDescription()
```

Gets the description of the account.

**Returns:**

- The description.

##### isDisabled

```java
public boolean isDisabled()
```

Determines whether or not the account is disabled.

**Returns:**

- True if the account is disabled, false otherwise.

##### isLocked

```java
public boolean isLocked()
```

Determines whether or not the account is locked.

**Returns:**

- True if the account is locked, false otherwise.

##### isSystemAccount

```java
public boolean isSystemAccount()
```

Determines whether or not the account is a system account. An account is a system account when it is on the IdentityNow application.

**Returns:**

- True if the account is a system account, false otherwise.

##### isUncorrelated

```java
public boolean isUncorrelated()
```

Determines whether or not the account is uncorrelated.

**Returns:**

- True if the account is uncorrelated, false otherwise.

##### isManuallyCorrelated

```java
public boolean isManuallyCorrelated()
```

Determines whether or not the account was manually correlated.

**Returns:**

- True if the account was manually correlated, false otherwise.

##### hasEntitlements

```java
public boolean hasEntitlements()
```

Determines whether or not the account has entitlements.

**Returns:**

- True if the account has entitlements, false otherwise.

### Class ManagedAttributeDetails

```java
public class ManagedAttributeDetails extends Object
```

Model to represent MangedAttribute "view" returned by IdnRuleUtil.

#### Constructors

##### ManagedAttributeDetails

```java
public ManagedAttributeDetails()
```

#### Methods

##### getDescription

```java
public String getDescription()
```

##### setDescription

```java
public ManagedAttributeDetails setDescription(String description)
```

##### getAttributes

```java
public Map<String,Object> getAttributes()
```

##### setAttributes

```java
public ManagedAttributeDetails setAttributes(Map<String,Object> attributes)
```

##### getName

```java
public String getName()
```

##### setName

```java
public ManagedAttributeDetails setName(String name)
```

##### getDisplayableName

```java
public String getDisplayableName()
```

The display name of the entitlement, derived from its display name when that is set and from its name otherwise. Only populated by IdnRuleUtil.findManagedAttributes.

**Returns:**

- The display name of the entitlement

##### setDisplayableName

```java
public ManagedAttributeDetails setDisplayableName(String displayableName)
```

##### getValue

```java
public String getValue()
```

##### setValue

```java
public ManagedAttributeDetails setValue(String value)
```

##### getType

```java
public String getType()
```

##### setType

```java
public ManagedAttributeDetails setType(String type)
```

### Interface Identity

```java
public interface Identity
```

Definition of a User interface available to Rule implementors.

#### Methods

##### getName

```java
String getName()
```

Get the internal name of the User.

**Returns:**

- the internal name

##### getDisplayName

```java
String getDisplayName()
```

Get the display name of the identity

**Returns:**

- The displayName

##### getId

```java
String getId()
```

Get the internal unique identifier.

**Returns:**

- The id

##### getFirstName

```java
String getFirstName()
```

Get the first name of the User.

**Returns:**

- The FirstName

##### getLastName

```java
String getLastName()
```

Get the last name of the User.

**Returns:**

- The LastName

##### getPhone

```java
String getPhone()
```

Get the phone of the User.

**Returns:**

- The phone

##### getWorkPhone

```java
String getWorkPhone()
```

Get the work phone of the User.

**Returns:**

- The work phone

##### getPersonalEmail

```java
String getPersonalEmail()
```

Get the personal email of the User.

**Returns:**

- The personal email address

##### getEmail

```java
String getEmail()
```

Get the work email of the User.

**Returns:**

- The work email

##### getLifecycleState

```java
String getLifecycleState()
```

Get the current lifecycle state of the User.

**Returns:**

- The lifecycle state

##### getAttributes

```java
Map<String,Object> getAttributes()
```

Get the raw attributes of the User.

**Returns:**

- The map attributes derived from attribute promotion.

##### getUid

```java
String getUid()
```

Get the uid of the USer;

**Returns:**

- The Uid

##### isManager

```java
boolean isManager()
```

Check to see if the current user has reports and is a manager.

**Returns:**

- true if the User is a manager, false otherwise

##### getManagerId

```java
String getManagerId()
```

The internal ID of the manager for this User.

**Returns:**

- The internal ID of the manager

##### getManagerName

```java
String getManagerName()
```

Gets the name of the user's manager.

**Returns:**

- The name of the manager

##### getCountry

```java
String getCountry()
```

Get the country of the user

**Returns:**

- The country

##### getEmployeeNumber

```java
String getEmployeeNumber()
```

Get the user's employee number;

**Returns:**

- The employee number

## sailpoint.server

### Enum IdnRuleUtil.FindOperation

```java
public static enum IdnRuleUtil.FindOperation extends Enum<IdnRuleUtil.FindOperation>
```

The match operations supported by `IdnRuleUtil.findManagedAttributes(java.lang.String, java.lang.String, sailpoint.server.IdnRuleUtil.ManagedAttributeProperty, sailpoint.server.IdnRuleUtil.FindOperation, java.lang.String, java.lang.String, sailpoint.server.IdnRuleUtil.ManagedAttributeProperty)`.

**All Implemented Interfaces:**

- `Serializable`, `Comparable<IdnRuleUtil.FindOperation>`

#### Methods

##### values

```java
public static IdnRuleUtil.FindOperation[] values()
```

Returns an array containing the constants of this enum type, in the order they are declared.

**Returns:**

- an array containing the constants of this enum type, in the order they are declared

##### valueOf

```java
public static IdnRuleUtil.FindOperation valueOf(String name)
```

Returns the enum constant of this type with the specified name. The string must match _exactly_ an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters:**

- `name` - the name of the enum constant to be returned.

**Returns:**

- the enum constant with the specified name

**Throws:**

- `IllegalArgumentException` - if this enum type has no constant with the specified name
- `NullPointerException` - if the argument is null

### Enum IdnRuleUtil.ManagedAttributeProperty

```java
public static enum IdnRuleUtil.ManagedAttributeProperty extends Enum<IdnRuleUtil.ManagedAttributeProperty>
```

The properties of the managed attribute model that `IdnRuleUtil.findManagedAttributes(java.lang.String, java.lang.String, sailpoint.server.IdnRuleUtil.ManagedAttributeProperty, sailpoint.server.IdnRuleUtil.FindOperation, java.lang.String, java.lang.String, sailpoint.server.IdnRuleUtil.ManagedAttributeProperty)` can query and sort on. These are limited to the indexed properties of the entitlement model.

**All Implemented Interfaces:**

- `Serializable`, `Comparable<IdnRuleUtil.ManagedAttributeProperty>`

#### Methods

##### values

```java
public static IdnRuleUtil.ManagedAttributeProperty[] values()
```

Returns an array containing the constants of this enum type, in the order they are declared.

**Returns:**

- an array containing the constants of this enum type, in the order they are declared

##### valueOf

```java
public static IdnRuleUtil.ManagedAttributeProperty valueOf(String name)
```

Returns the enum constant of this type with the specified name. The string must match _exactly_ an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters:**

- `name` - the name of the enum constant to be returned.

**Returns:**

- the enum constant with the specified name

**Throws:**

- `IllegalArgumentException` - if this enum type has no constant with the specified name
- `NullPointerException` - if the argument is null

### Interface IdnRuleUtil

```java
public interface IdnRuleUtil
```

Utility class containing methods you can use within a rule to perform common tasks.

Methods that target a specific source identify that source by its id. The account lookup methods still resolve a source name that is passed in place of an id, so existing rules keep working, but rules should pass the source id. The methods that read entitlement data, source configuration or searchable account attributes require the source id.

#### Fields

##### STARTS_WITH_FILTER

```java
static final String STARTS_WITH_FILTER
```

Operation that matches values beginning with the supplied value.

##### EQUALS_FILTER

```java
static final String EQUALS_FILTER
```

Operation that matches values equal to the supplied value.

##### TYPE_PERMISSION

```java
static final String TYPE_PERMISSION
```

The Permission managed attribute type, for use as the entitlementType argument of `findManagedAttributes(java.lang.String, java.lang.String, sailpoint.server.IdnRuleUtil.ManagedAttributeProperty, sailpoint.server.IdnRuleUtil.FindOperation, java.lang.String, java.lang.String, sailpoint.server.IdnRuleUtil.ManagedAttributeProperty)`.

##### TYPE_ENTITLEMENT

```java
static final String TYPE_ENTITLEMENT
```

The Entitlement managed attribute type, for use as the entitlementType argument of `findManagedAttributes(java.lang.String, java.lang.String, sailpoint.server.IdnRuleUtil.ManagedAttributeProperty, sailpoint.server.IdnRuleUtil.FindOperation, java.lang.String, java.lang.String, sailpoint.server.IdnRuleUtil.ManagedAttributeProperty)`.

#### Methods

##### accountExistsByNativeIdentity

```java
boolean accountExistsByNativeIdentity(String sourceId, String nativeIdentity) throws sailpoint.tools.GeneralException
```

Determines if an account currently exists on a source using the native identity.

**Parameters:**

- `sourceId` - The id of the source.
- `nativeIdentity` - The native identity of the account.

**Returns:**

- True if the account exists, false otherwise.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### accountExistsByDisplayName

```java
boolean accountExistsByDisplayName(String sourceId, String displayName) throws sailpoint.tools.GeneralException
```

Determines if an account currently exists on a source using the display name.

**Parameters:**

- `sourceId` - The id of the source.
- `displayName` - The display name of the account.

**Returns:**

- True if the account exists, false otherwise.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### getAccountByNativeIdentity

```java
Account getAccountByNativeIdentity(String sourceId, String nativeIdentity) throws sailpoint.tools.GeneralException
```

Gets an account on a source using the native identity.

**Parameters:**

- `sourceId` - The id of the source.
- `nativeIdentity` - The native identity of the account.

**Returns:**

- The Account representing the account or null if not found. If more than one is found then the first Account found is returned.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### getAccountByDisplayName

```java
Account getAccountByDisplayName(String sourceId, String displayName) throws sailpoint.tools.GeneralException
```

Gets an account on a source using the display name.

**Parameters:**

- `sourceId` - The id of the source.
- `displayName` - The display name of the account.

**Returns:**

- The Account representing the account or null if not found. If more than one is found then the first Account found is returned.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### getAllAccounts

```java
List<Account> getAllAccounts(String sourceId, String identityName) throws sailpoint.tools.GeneralException
```

Given the id of the source and the identity name return the list of Account objects found for the identity.

**Parameters:**

- `sourceId` - The id of the source
- `identityName` - The name of the identity

**Returns:**

- The list of Accounts found for the identity, or null if the identity has no accounts on the source or either parameter is null

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### getFirstAccount

```java
Account getFirstAccount(String sourceId, String identityName) throws sailpoint.tools.GeneralException
```

Get the first account found for the source and identityName. If there is more than one account the first account will be returned.

**Parameters:**

- `sourceId` - The id of the source
- `identityName` - The name of the Identity

**Returns:**

- The account object

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### getFirstAccountNativeIdentity

```java
String getFirstAccountNativeIdentity(String sourceId, String identityName) throws sailpoint.tools.GeneralException
```

Get the first account for the source and identityName and return the first account's native Identity.

**Parameters:**

- `sourceId` - The id of the source
- `identityName` - The name of the identity

**Returns:**

- The first link's nativeIdentity

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### getFirstAccountNativeIdentityByAttribute

```java
String getFirstAccountNativeIdentityByAttribute(String sourceId, String identityName, String attributeName, Object attributeValue) throws sailpoint.tools.GeneralException
```

Method that will find the first nativeIdentity based on the attributeName and attributeValue being passed in. This method will iterate over the list of Accounts associated to the Identity for the Source specified.

**Parameters:**

- `sourceId` - The id of the source
- `identityName` - The name of the identity we are using
- `attributeName` - The name of the attribute we are to match
- `attributeValue` - The value of the attribute we are to match

**Returns:**

- The first non-null AND non-empty nativeIdentity that matches the passed in identity, attributeName and attributeValue. When matching attributeValue if the values are both null they are equal, if the value is an empty string it'll be transformed to a null.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### findAccountsByAttribute

```java
List<Account> findAccountsByAttribute(String sourceId, String identityName, String attributeName, Object attributeValue) throws sailpoint.tools.GeneralException
```

Method that will return a list of accounts for the given Identity that matches the attributeName and values passed to the method.

**Parameters:**

- `sourceId` - The id of the source
- `identityName` - The name of the identity we are using
- `attributeName` - The name of the attribute we are to match
- `attributeValue` - The value of the attribute we are to match

**Returns:**

- accounts that match the given identity, source, attribute and value, empty list if no accounts are found.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### countAccounts

```java
int countAccounts(String sourceId) throws sailpoint.tools.GeneralException
```

Counts the number of accounts on a source.

**Parameters:**

- `sourceId` - The id of the source.

**Returns:**

- The total number of accounts.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### getRawAccountAttribute

```java
Object getRawAccountAttribute(String sourceId, String nativeIdentity, String attribute) throws sailpoint.tools.GeneralException
```

Gets the value of an attribute from an account on a source.

**Parameters:**

- `sourceId` - The id of the source.
- `nativeIdentity` - The native identity of the account.
- `attribute` - The name of the attribute to retrieve.

**Returns:**

- The attribute value or null if the attribute does not exist.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### getRawAccountAttribute

```java
Object getRawAccountAttribute(Account account, String attribute)
```

Gets the value of an attribute from an account.

**Parameters:**

- `account` - The account on the source.
- `attribute` - The name of the attribute to retrieve.

**Returns:**

- The attribute value or null if the attribute does not exist.

##### getAccountAttribute

```java
String getAccountAttribute(String sourceId, String nativeIdentity, String attribute) throws sailpoint.tools.GeneralException
```

Gets the String value of an attribute from an account on a source.

**Parameters:**

- `sourceId` - The id of the source.
- `nativeIdentity` - The native identity of the account.
- `attribute` - The name of the attribute to retrieve.

**Returns:**

- The attribute value or null if the attribute does not exist.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### getAccountAttribute

```java
String getAccountAttribute(Account account, String attribute)
```

Gets the String value of an attribute from an account.

**Parameters:**

- `account` - The account on the source.
- `attribute` - The name of the attribute to retrieve.

**Returns:**

- The attribute value or null if the attribute does not exist.

##### getAccountAttributeBool

```java
boolean getAccountAttributeBool(String sourceId, String nativeIdentity, String attribute) throws sailpoint.tools.GeneralException
```

Gets the boolean value of an attribute from an account on a source.

**Parameters:**

- `sourceId` - The id of the source.
- `nativeIdentity` - The native identity of the account.
- `attribute` - The name of the attribute to retrieve.

**Returns:**

- The attribute value or false if the attribute does not exist.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### getAccountAttributeBool

```java
boolean getAccountAttributeBool(Account account, String attribute)
```

Gets the boolean value of an attribute from an account.

**Parameters:**

- `account` - The account on the source.
- `attribute` - The name of the attribute to retrieve.

**Returns:**

- The attribute value or false if the attribute does not exist.

##### attrSearchCountAccounts

```java
int attrSearchCountAccounts(List<String> sourceIds, String attributeName, String operation, List<String> values)
```

Count the accounts that match the searchable attribute and value.

**Parameters:**

- `sourceIds` - The list of source ids that represent the sources of the data.
- `attributeName` - The name of the searchable account attribute. The name parameter is required.
- `operation` - The operation to use when matching, it'll either be Equals or StartsWith.
- `values` - The list of values of that searchable attribute to match. The values parameter is required.

**Returns:**

- The number of accounts that match the parameters provided.

**Throws:**

- `IllegalStateException` - wrapping underlying errors

**See Also:**

- `EQUALS_FILTER`
- `STARTS_WITH_FILTER`

##### attrSearchGetIdentityName

```java
String attrSearchGetIdentityName(List<String> sourceIds, String attributeName, String operation, List<String> values)
```

Get the identity name for the account matching the specified criteria.

**Parameters:**

- `sourceIds` - The list of source ids that represent the sources of the data
- `attributeName` - The name of the searchable account attribute. The name parameter is required.
- `operation` - The operation to use when matching, it'll either be Equals or StartsWith.
- `values` - The list of values of that searchable attribute to match. The values parameter is required.

**Returns:**

- The name of the Identity that matched the account that match the parameters provided.

**Throws:**

- `IllegalStateException` - wrapping underlying errors

**See Also:**

- `EQUALS_FILTER`
- `STARTS_WITH_FILTER`

##### getAccountAttributeInt

```java
int getAccountAttributeInt(String sourceId, String nativeIdentity, String attribute) throws sailpoint.tools.GeneralException
```

Gets the int value of an attribute from an account on a source.

**Parameters:**

- `sourceId` - The id of the source.
- `nativeIdentity` - The native identity of the account.
- `attribute` - The name of the attribute to retrieve.

**Returns:**

- The attribute value or zero if the attribute does not exist.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### getAccountAttributeInt

```java
int getAccountAttributeInt(Account account, String attribute)
```

Gets the int value of an attribute from an account.

**Parameters:**

- `account` - The account on the source.
- `attribute` - The name of the attribute to retrieve.

**Returns:**

- The attribute value or zero if the attribute does not exist.

##### getManagedAttributeDescription

```java
String getManagedAttributeDescription(String sourceId, String name, String value, ManagedAttribute.Type type) throws sailpoint.tools.GeneralException
```

Finds ManagedAttribute description by provided sourceId/name/value/type.

**Parameters:**

- `sourceId` - The sourceId used to query the ManagedAttribute.
- `name` - The name of the attribute used to query the ManagedAttribute.
- `value` - The value of the attribute used to query the ManagedAttribute.
- `type` - The type of the attribute used to query the ManagedAttribute (see enum ManagedAttribute.Type). Defaults to Entitlement (if null provided).

**Returns:**

- ManagedAttribute's description if found or else null.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### getManagedAttributeDetails

```java
ManagedAttributeDetails getManagedAttributeDetails(String sourceId, String name, String value, ManagedAttribute.Type type) throws sailpoint.tools.GeneralException
```

Finds ManagedAttribute by sourceId/name/value/type and returns its details in ManagedAttributeDetails model.

**Parameters:**

- `sourceId` - The sourceId used to query the ManagedAttribute.
- `name` - The name of the attribute used to query the ManagedAttribute.
- `value` - The value of the attribute used to query the ManagedAttribute.
- `type` - The type of the attribute used to query the ManagedAttribute (see enum ManagedAttribute.Type). Defaults to Entitlement (if null provided).

**Returns:**

- ManagedAttributeDetails if found or else null.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### findManagedAttributes

```java
List<ManagedAttributeDetails> findManagedAttributes(String sourceId, String attributeName, IdnRuleUtil.ManagedAttributeProperty property, IdnRuleUtil.FindOperation operation, String valueToMatch, String entitlementType, IdnRuleUtil.ManagedAttributeProperty sortAttribute) throws sailpoint.tools.GeneralException
```

Find the entitlements on a source that match the supplied criteria and return them as ManagedAttributeDetails models.

**Parameters:**

- `sourceId` - The id of the source to query. This parameter is required.
- `attributeName` - The attribute from the account schema the entitlement belongs to, i.e. memberOf. Pass null to match entitlements of any attribute.
- `property` - The searchable property to match valueToMatch against. Pass null to match every entitlement on the source.
- `operation` - The operation to use when matching the property.
- `valueToMatch` - The value the property is matched against.
- `entitlementType` - The managed attribute type to query, see TYPE_ENTITLEMENT and TYPE_PERMISSION. When null, every type other than Permission is matched.
- `sortAttribute` - The property to sort the results by in ascending order. Pass null to leave the results unsorted.

**Returns:**

- The matching ManagedAttributeDetails, at most 250 of them. Narrow the criteria to reduce the results. Empty if nothing matched.

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors
- `NullPointerException` - when sourceId is null

**See Also:**

- `IdnRuleUtil.ManagedAttributeProperty`
- `IdnRuleUtil.FindOperation`
- `TYPE_ENTITLEMENT`
- `TYPE_PERMISSION`

##### getIdentityById

```java
Identity getIdentityById(String id)
```

Fetch an identity by the internal id.

**Parameters:**

- `id` - The id to use when fetching an identity object

**Returns:**

- A DTO representing the Identity, will throw if identity was not found

##### findIdentitiesBySearchableIdentityAttribute

```java
List<Identity> findIdentitiesBySearchableIdentityAttribute(String attributeName, String operation, String value, String sortAttribute)
```

Find and return the users that match the incoming attributeName, operation, value ordered by the specified sortAttribute

**Parameters:**

- `attributeName` - The attribute that should be searched, must be searchable and non-null
- `operation` - The operation to be used when searching; only Equals and StartsWith are supported
- `value` - The value that should match and must be non-null
- `sortAttribute` - The attribute that should be used while sorting Default ordering will be on uid if not specified and this also must be searchable Sort will always be in ascending order

**Returns:**

- The List of users that match the passed in parameters. The max number returned values will be limited to 50.

**Throws:**

- `IllegalStateException` - when attribute provided is not searchable, when operation is not StartsWith or Equals, the sortAttribute is not searchable, or if there are issues during the search

**See Also:**

- `EQUALS_FILTER`
- `STARTS_WITH_FILTER`

##### countIdentitiesBySearchableIdentityAttribute

```java
int countIdentitiesBySearchableIdentityAttribute(String attributeName, String operation, String value)
```

Count and return the number of users that match the incoming attributeName, operation and value.

**Parameters:**

- `attributeName` - The attribute that should be searched, must be searchable and non-null
- `operation` - The operation to be used when searching; only Equals and StartsWith are supported
- `value` - The value that should match and must be non-null

**Returns:**

- The number of identities that match the parameters

**Throws:**

- `IllegalStateException` - when attribute provided is not searchable, when operation is not StartsWith or Equals, or if there are issues during the count operation

**See Also:**

- `EQUALS_FILTER`
- `STARTS_WITH_FILTER`

##### isUniqueLDAPValue

```java
boolean isUniqueLDAPValue(String identityNameOrId, String applicationNameOrId, String attributeName, String attributeValue)
```

A method that can be used to call LDAP type connectors to look for unique values. The connector is called with a specific search filter based on the attributeName and value that is passed into this method. If there is a value returned the values is considered to be non-unique.

**Parameters:**

- `identityNameOrId` - The name or ID of the identity we are using
- `applicationNameOrId` - The name or ID of the source we are targeting
- `attributeName` - The name of the attribute we want to validate
- `attributeValue` - The value of the attribute we want to validate

**Returns:**

- true if the value is unique AND false otherwise. If the source or identity can't be found an IllegalStateException will be thrown.

##### getSourceAttributeBySourceId

```java
String getSourceAttributeBySourceId(String sourceId, String attributeName) throws sailpoint.tools.GeneralException
```

Get a single Source string attribute from a source using the source id

**Parameters:**

- `sourceId` - The id of the source
- `attributeName` - The name/key of the attribute to return

**Returns:**

- The value if found in the attributes

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### getSourceAttributeBySourceName

```java
String getSourceAttributeBySourceName(String sourceName, String attributeName) throws sailpoint.tools.GeneralException
```

Get a single Source string attribute from a source using the source name

**Parameters:**

- `sourceName` - The internal name of the source, i.e. application.getName() rather than the display name
- `attributeName` - The name/key of the attribute to return

**Returns:**

- The value if found in the attributes

**Throws:**

- `sailpoint.tools.GeneralException` - wrapping underlying DB related errors

##### isUniqueAccountId

```java
boolean isUniqueAccountId(String identityNameOrId, String applicationNameOrId, String accountId)
```

A method that will call getObject() on the connector for the Account type and test if an account with the given accountId exists. If the account exists the method will return false, otherwise true.

**Parameters:**

- `identityNameOrId` - The name or ID of the identity we are using
- `applicationNameOrId` - The name or ID of the source we are targeting
- `accountId` - The accountId we are trying to validate

**Returns:**

- true if the account is unique, false otherwise

##### otoa

```java
String otoa(Object object)
```

Convert an object to a String.

**Parameters:**

- `object` - The object to convert

**Returns:**

- The String value for a non-null object, null otherwise

##### otob

```java
boolean otob(Object object)
```

Convert an object to a boolean.

**Parameters:**

- `object` - The object to convert

**Returns:**

- True if the object is a true Boolean or the String "true" ignoring case, false otherwise

##### asList

```java
List asList(Object object)
```

Return the given object as a List. A List is returned as is, any other collection is copied into a new List, and a non-collection is wrapped in a new single element List.

**Parameters:**

- `object` - The object to return as a List

**Returns:**

- The object as a List, or null if the object is null

##### nullSafeEq

```java
boolean nullSafeEq(Object o1, Object o2)
```

Perform a null-safe equality comparison between two objects. Two null objects are not equal.

**Parameters:**

- `o1` - The first object to compare
- `o2` - The second object to compare

**Returns:**

- True if both objects are non-null and equal

##### nullSafeEq

```java
boolean nullSafeEq(Object o1, Object o2, boolean nullsEq)
```

Perform a null-safe equality comparison between two objects, choosing whether two nulls are equal.

**Parameters:**

- `o1` - The first object to compare
- `o2` - The second object to compare
- `nullsEq` - Whether two null objects should be considered equal

**Returns:**

- True if the objects are equal under the rules above

##### nullSafeCaseInsensitiveEq

```java
boolean nullSafeCaseInsensitiveEq(String o1, String o2)
```

Perform a null-safe, case-insensitive equality comparison between two Strings. Two null Strings are equal.

**Parameters:**

- `o1` - The first String to compare
- `o2` - The second String to compare

**Returns:**

- True if the Strings are equal ignoring case

##### nullSafeCompareTo

```java
<T extends Comparable> int nullSafeCompareTo(T o1, T o2)
```

Compare two objects that may be null. Two nulls are equal, and a null sorts after a non-null.

**Type Parameters:**

- `T` - The Comparable type of the objects being compared

**Parameters:**

- `o1` - The first object to compare
- `o2` - The second object to compare

**Returns:**

- A negative number, zero or a positive number as o1 sorts before, with, or after o2

##### dateToString

```java
String dateToString(Date src, String format)
```

Format a Date as a String using the JVM's default time zone.

**Parameters:**

- `src` - The date to format
- `format` - The date format to apply

**Returns:**

- The formatted date

##### dateToString

```java
String dateToString(Date src, String format, TimeZone tz)
```

Format a Date as a String in the supplied time zone.

**Parameters:**

- `src` - The date to format
- `format` - The date format to apply
- `tz` - The time zone to format the date in

**Returns:**

- The formatted date

## sailpoint.tools

### Class Message

```java
public class Message extends sailpoint.tools.xml.AbstractXmlObject implements sailpoint.tools.Localizable, Serializable
```

A class containing all the elements needed to generate localized message text, including the key of the message and any parameters which should be injected into the message string.

**All Implemented Interfaces:**

- `Serializable`, `sailpoint.tools.Localizable`, `sailpoint.tools.xml.PersistentXmlObject`

#### Constructors

##### Message

```java
public Message()
```

Default constructor

##### Message

```java
public Message(String key, Object... args)
```

Creates Message instance with given key and arguments. Message key can be a valid key from a resource bundle, or plain text. Message type is defaulted to `Type.Info`.

**Parameters:**

- `key` - ResourceBundle essage key, or a plain text message
- `args` - message format args

##### Message

```java
public Message(Message.Type type, String key, Object... args)
```

Creates a new instance for the given type, key and set of parameters.

**Parameters:**

- `type` - Message type: Warn, Error, etc.
- `key` - ResourceBundle message key, or a plain text message
- `args` - Any parameters to be inserted into the message. The list can be made up of any object. If the parameter is another Message, it will be localized, if not we will call toString() to get the value.

##### Message

```java
public Message(Message.Type type, Throwable t)
```

Creates a message for the given exception.

If the throwable instance is an instance or subclass of `sailpoint.tools.GeneralException` the message is set using `AbstractLocalizableException.getMessageInstance()`. If the exception is any other type, a generic exception message is used, in the form of _'An unexpected error occurred: '_ with the text from `exception.getLocalizedMessage()` used to populate the exception text parameter.

**Parameters:**

- `type` - Message type: Warn, Error, etc. If null, Error is used.
- `t` - Exception instance to to create a message from. Can be null, but should not be.

#### Methods

##### warn

```java
public static Message warn(String key, Object... args)
```

Convenience constructors.

##### error

```java
public static Message error(String key, Object... args)
```

##### info

```java
public static Message info(String key, Object... args)
```

##### localize

```java
public static Message localize(String key)
```

Localizes the given key. This method is ideally suited for use in Beanshell since Beanshell does not support varargs.

##### localize

```java
public static Message localize(String key, Object[] arguments)
```

Localizes the given key with the given paramters. This method is ideally suited for use in Beanshell since Beanshell does not support varargs.

##### getMessage

```java
public String getMessage()
```

Returns message localized in US english. Used for logging messages.

**Returns:**

- Message localized for USofA.

##### getLocalizedMessage

```java
public String getLocalizedMessage()
```

Gets message text localized for the default locale and server timezone.

**Specified by:**

- `getLocalizedMessage` in interface `sailpoint.tools.Localizable`

**Returns:**

- message localized for the default locale and timezone.

##### toString

```java
public String toString()
```

Convenient so we can just print them.

**Overrides:**

- `toString` in class `Object`

##### getLocalizedMessage

```java
public String getLocalizedMessage(Locale locale, TimeZone timezone)
```

Creates localized text using the given locale and timezone.

**Specified by:**

- `getLocalizedMessage` in interface `sailpoint.tools.Localizable`

**Parameters:**

- `locale` - Locale to use. If null the default locale is used.
- `timezone` - TimeZone to use. If null the server timezone is used.

**Returns:**

- localized message text.

##### getBundleMessage

```java
protected String getBundleMessage(String key, Locale locale)
```

Gets message from the Internationalizer. This method is overridden in unit tests so that we do no rely on any external resource bundles.

**Parameters:**

- `key` - The key to look up
- `locale` - Locale to

**Returns:**

- String message for the given key and locale.

##### setKey

```java
public void setKey(String key)
```

Sets the message key. If the key is not found in a resource bundle, it will be returned when the message is rendered, so the key argument can also be a plain text message.

**Parameters:**

- `key` - ResourceBundle message key, or a plain text message

##### getKey

```java
public String getKey()
```

Gets the message key. The key can be a valid key from a ResourceBundle, or plain text.

**Returns:**

- Message key, or a plain text message

##### getType

```java
public Message.Type getType()
```

Gets the type of message.

**Returns:**

- Message type: Warn, Error, etc.

##### setType

```java
public void setType(Message.Type type)
```

Sets the type of message.

**Parameters:**

- `type` - Message type: Warn, Error, etc.

##### isType

```java
public boolean isType(Message.Type theType)
```

Compares the given type to the instance's message type.

**Parameters:**

- `theType` - The type to compare. If null, false is returned.

**Returns:**

- True if theType matches the instances type.

##### isPlainText

```java
public boolean isPlainText()
```

Returns true if the message is plain text and does not match an existing key in one of the message catalogs.

**Returns:**

- true if the message does not match a key in the message catalogs.

##### setParameters

```java
public void setParameters(List<Object> parameters)
```

Sets parameters to insert into the message when it is rendered. These parameters can be other Message instances, LocalizedDates Dates, Numbers, String or Throwables. Any other object will be converted to a string using the toString() method. Nulls are treated as an empty string.

**Parameters:**

- `parameters` - Parameters to insert into the message

##### getParameters

```java
public List<Object> getParameters()
```

Gets parameters to insert into the message when it is rendered. These parameters can be other Message instances, LocalizedDates Dates, Numbers, String or Throwables. Any other object will be converted to a string using the toString() method. Nulls are treated as an empty string.

**Returns:**

- Parameters to insert into the message

##### getMaxLength

```java
public Integer getMaxLength()
```

Maximum size of the resulting message text string. If Null message will not be truncated.

##### setMaxLength

```java
public void setMaxLength(Integer maxLength)
```

Maximum size of the string. Resulting message text will be truncated at this length and formatted into MessageKeys.MSG_TRUNCATED. !!Note that that the formatted message can be longer than the maxlength due to the addition of the content of MSG_TRUNCATED.

##### isError

```java
public boolean isError()
```

Convenience method to determine if this message is an error.

**Returns:**

- True if message Type==Error

##### isWarning

```java
public boolean isWarning()
```

Convenience method to determine if this message is a warning.

**Returns:**

- True if message Type==Warn

##### equals

```java
public boolean equals(Object other)
```

For comparing messages for equality test to see if the key, type and parameters are equal.

**Overrides:**

- `equals` in class `Object`

### Enum Message.Type

```java
public static enum Message.Type extends Enum<Message.Type>
```

Type or severity of the message.

**All Implemented Interfaces:**

- `Serializable`, `Comparable<Message.Type>`

#### Methods

##### values

```java
public static Message.Type[] values()
```

Returns an array containing the constants of this enum type, in the order they are declared.

**Returns:**

- an array containing the constants of this enum type, in the order they are declared

##### valueOf

```java
public static Message.Type valueOf(String name)
```

Returns the enum constant of this type with the specified name. The string must match _exactly_ an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters:**

- `name` - the name of the enum constant to be returned.

**Returns:**

- the enum constant with the specified name

**Throws:**

- `IllegalArgumentException` - if this enum type has no constant with the specified name
- `NullPointerException` - if the argument is null
