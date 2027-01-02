"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // lib/constants.js
  var require_constants = __commonJS({
    "lib/constants.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get ANGLES_MULTIPLIER() {
          return ANGLES_MULTIPLIER;
        },
        get ANONYMOUS() {
          return ANONYMOUS;
        },
        get CANVAS() {
          return CANVAS;
        },
        get DEGREES_TO_RADIANS_MULTIPLIER() {
          return DEGREES_TO_RADIANS_MULTIPLIER;
        },
        get DESIGN_CAMERA() {
          return DESIGN_CAMERA;
        },
        get EXT_TEXTURE_FILTER_ANISOTROPIC() {
          return EXT_TEXTURE_FILTER_ANISOTROPIC;
        },
        get FUNCTION() {
          return FUNCTION;
        },
        get GAMING_CAMERA() {
          return GAMING_CAMERA;
        },
        get HEIGHT() {
          return HEIGHT;
        },
        get INVERT_MULTIPLIER() {
          return INVERT_MULTIPLIER;
        },
        get MINIMUM_DISTANCE() {
          return MINIMUM_DISTANCE;
        },
        get MOUSE_WHEEL_DELTA_MULTIPLIER() {
          return MOUSE_WHEEL_DELTA_MULTIPLIER;
        },
        get MOZ_EXT_TEXTURE_FILTER_ANISOTROPIC() {
          return MOZ_EXT_TEXTURE_FILTER_ANISOTROPIC;
        },
        get RELATIVE_MOUSE_COORDINATES_MULTIPLIER() {
          return RELATIVE_MOUSE_COORDINATES_MULTIPLIER;
        },
        get STRING() {
          return STRING;
        },
        get VERTICES_LENGTH() {
          return VERTICES_LENGTH;
        },
        get WEBGL() {
          return WEBGL;
        },
        get WEBKIT_EXT_TEXTURE_FILTER_ANISOTROPIC() {
          return WEBKIT_EXT_TEXTURE_FILTER_ANISOTROPIC;
        },
        get WIDTH() {
          return WIDTH;
        }
      });
      var WEBGL = "webgl";
      var WIDTH = "width";
      var HEIGHT = "height";
      var CANVAS = "canvas";
      var STRING = "string";
      var FUNCTION = "function";
      var ANONYMOUS = "anonymous";
      var GAMING_CAMERA = "gaming_camera";
      var DESIGN_CAMERA = "design_camera";
      var VERTICES_LENGTH = 3;
      var MINIMUM_DISTANCE = 1;
      var INVERT_MULTIPLIER = -1;
      var ANGLES_MULTIPLIER = 0.01;
      var MOUSE_WHEEL_DELTA_MULTIPLIER = 0.25;
      var DEGREES_TO_RADIANS_MULTIPLIER = Math.PI / 180;
      var EXT_TEXTURE_FILTER_ANISOTROPIC = "EXT_texture_filter_anisotropic";
      var MOZ_EXT_TEXTURE_FILTER_ANISOTROPIC = "MOZ_EXT_texture_filter_anisotropic";
      var WEBKIT_EXT_TEXTURE_FILTER_ANISOTROPIC = "WEBKIT_EXT_texture_filter_anisotropic";
      var RELATIVE_MOUSE_COORDINATES_MULTIPLIER = 0.025;
    }
  });

  // node_modules/necessary/lib/levels.js
  var require_levels = __commonJS({
    "node_modules/necessary/lib/levels.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get DEBUG_LEVEL() {
          return DEBUG_LEVEL;
        },
        get ERROR_LEVEL() {
          return ERROR_LEVEL;
        },
        get FATAL_LEVEL() {
          return FATAL_LEVEL;
        },
        get INFO_LEVEL() {
          return INFO_LEVEL;
        },
        get TRACE_LEVEL() {
          return TRACE_LEVEL;
        },
        get WARNING_LEVEL() {
          return WARNING_LEVEL;
        },
        get default() {
          return _default;
        }
      });
      var TRACE_LEVEL = "trace";
      var DEBUG_LEVEL = "debug";
      var INFO_LEVEL = "info";
      var WARNING_LEVEL = "warning";
      var ERROR_LEVEL = "error";
      var FATAL_LEVEL = "fatal";
      var _default = {
        TRACE_LEVEL,
        DEBUG_LEVEL,
        INFO_LEVEL,
        WARNING_LEVEL,
        ERROR_LEVEL,
        FATAL_LEVEL
      };
    }
  });

  // node_modules/necessary/lib/methods.js
  var require_methods = __commonJS({
    "node_modules/necessary/lib/methods.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get DELETE_METHOD() {
          return DELETE_METHOD;
        },
        get GET_METHOD() {
          return GET_METHOD;
        },
        get OPTIONS_METHOD() {
          return OPTIONS_METHOD;
        },
        get PATCH_METHOD() {
          return PATCH_METHOD;
        },
        get POST_METHOD() {
          return POST_METHOD;
        },
        get PUT_METHOD() {
          return PUT_METHOD;
        },
        get default() {
          return _default;
        }
      });
      var GET_METHOD = "GET";
      var PUT_METHOD = "PUT";
      var POST_METHOD = "POST";
      var PATCH_METHOD = "PATCH";
      var DELETE_METHOD = "DELETE";
      var OPTIONS_METHOD = "OPTIONS";
      var _default = {
        GET_METHOD,
        PUT_METHOD,
        POST_METHOD,
        PATCH_METHOD,
        DELETE_METHOD,
        OPTIONS_METHOD
      };
    }
  });

  // node_modules/necessary/lib/headers.js
  var require_headers = __commonJS({
    "node_modules/necessary/lib/headers.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get ACCEPT_HEADER() {
          return ACCEPT_HEADER;
        },
        get ACCESS_CONTROL_ALLOW_HEADERS_HEADER() {
          return ACCESS_CONTROL_ALLOW_HEADERS_HEADER;
        },
        get ACCESS_CONTROL_ALLOW_METHODS_HEADER() {
          return ACCESS_CONTROL_ALLOW_METHODS_HEADER;
        },
        get ACCESS_CONTROL_ALLOW_ORIGIN_HEADER() {
          return ACCESS_CONTROL_ALLOW_ORIGIN_HEADER;
        },
        get ACCESS_CONTROL_REQUEST_METHOD_HEADER() {
          return ACCESS_CONTROL_REQUEST_METHOD_HEADER;
        },
        get AUTHORIZATION_HEADER() {
          return AUTHORIZATION_HEADER;
        },
        get CACHE_CONTROL_HEADER() {
          return CACHE_CONTROL_HEADER;
        },
        get CONTENT_DISPOSITION_HEADER() {
          return CONTENT_DISPOSITION_HEADER;
        },
        get CONTENT_LENGTH_HEADER() {
          return CONTENT_LENGTH_HEADER;
        },
        get CONTENT_TYPE_HEADER() {
          return CONTENT_TYPE_HEADER;
        },
        get LOCATION_HEADER() {
          return LOCATION_HEADER;
        },
        get PRAGMA_HEADER() {
          return PRAGMA_HEADER;
        },
        get SET_COOKIE_HEADER() {
          return SET_COOKIE_HEADER;
        },
        get TRANSFER_ENCODING_HEADER() {
          return TRANSFER_ENCODING_HEADER;
        },
        get USER_AGENT_HEADER() {
          return USER_AGENT_HEADER;
        },
        get default() {
          return _default;
        }
      });
      var PRAGMA_HEADER = "pragma";
      var ACCEPT_HEADER = "accept";
      var LOCATION_HEADER = "location";
      var SET_COOKIE_HEADER = "set-cookie";
      var USER_AGENT_HEADER = "user-agent";
      var CONTENT_TYPE_HEADER = "content-type";
      var AUTHORIZATION_HEADER = "authorization";
      var CACHE_CONTROL_HEADER = "cache-control";
      var CONTENT_LENGTH_HEADER = "content-length";
      var TRANSFER_ENCODING_HEADER = "transfer-encoding";
      var CONTENT_DISPOSITION_HEADER = "content-disposition";
      var ACCESS_CONTROL_ALLOW_ORIGIN_HEADER = "access-control-allow-origin";
      var ACCESS_CONTROL_ALLOW_METHODS_HEADER = "access-control-allow-methods";
      var ACCESS_CONTROL_ALLOW_HEADERS_HEADER = "access-control-allow-headers";
      var ACCESS_CONTROL_REQUEST_METHOD_HEADER = "access-control-request-method";
      var _default = {
        PRAGMA_HEADER,
        ACCEPT_HEADER,
        LOCATION_HEADER,
        SET_COOKIE_HEADER,
        USER_AGENT_HEADER,
        CONTENT_TYPE_HEADER,
        AUTHORIZATION_HEADER,
        CACHE_CONTROL_HEADER,
        CONTENT_LENGTH_HEADER,
        TRANSFER_ENCODING_HEADER,
        CONTENT_DISPOSITION_HEADER,
        ACCESS_CONTROL_ALLOW_ORIGIN_HEADER,
        ACCESS_CONTROL_ALLOW_METHODS_HEADER,
        ACCESS_CONTROL_ALLOW_HEADERS_HEADER,
        ACCESS_CONTROL_REQUEST_METHOD_HEADER
      };
    }
  });

  // node_modules/necessary/lib/keyCodes.js
  var require_keyCodes = __commonJS({
    "node_modules/necessary/lib/keyCodes.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get ARROW_DOWN_KEY_CODE() {
          return ARROW_DOWN_KEY_CODE;
        },
        get ARROW_LEFT_KEY_CODE() {
          return ARROW_LEFT_KEY_CODE;
        },
        get ARROW_RIGHT_KEY_CODE() {
          return ARROW_RIGHT_KEY_CODE;
        },
        get ARROW_UP_KEY_CODE() {
          return ARROW_UP_KEY_CODE;
        },
        get BACKSPACE_KEY_CODE() {
          return BACKSPACE_KEY_CODE;
        },
        get DELETE_KEY_CODE() {
          return DELETE_KEY_CODE;
        },
        get ENTER_KEY_CODE() {
          return ENTER_KEY_CODE;
        },
        get ESCAPE_KEY_CODE() {
          return ESCAPE_KEY_CODE;
        },
        get SHIFT_KEY_CODE() {
          return SHIFT_KEY_CODE;
        },
        get TAB_KEY_CODE() {
          return TAB_KEY_CODE;
        },
        get default() {
          return _default;
        }
      });
      var TAB_KEY_CODE = 9;
      var SHIFT_KEY_CODE = 16;
      var ENTER_KEY_CODE = 13;
      var ESCAPE_KEY_CODE = 27;
      var DELETE_KEY_CODE = 46;
      var BACKSPACE_KEY_CODE = 8;
      var ARROW_UP_KEY_CODE = 38;
      var ARROW_DOWN_KEY_CODE = 40;
      var ARROW_LEFT_KEY_CODE = 37;
      var ARROW_RIGHT_KEY_CODE = 39;
      var _default = {
        TAB_KEY_CODE,
        SHIFT_KEY_CODE,
        ENTER_KEY_CODE,
        ESCAPE_KEY_CODE,
        DELETE_KEY_CODE,
        BACKSPACE_KEY_CODE,
        ARROW_UP_KEY_CODE,
        ARROW_DOWN_KEY_CODE,
        ARROW_LEFT_KEY_CODE,
        ARROW_RIGHT_KEY_CODE
      };
    }
  });

  // node_modules/necessary/lib/encodings.js
  var require_encodings = __commonJS({
    "node_modules/necessary/lib/encodings.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get BASE64_ENCODING() {
          return BASE64_ENCODING;
        },
        get UTF8_ENCODING() {
          return UTF8_ENCODING;
        },
        get UTF_8_ENCODING() {
          return UTF_8_ENCODING;
        },
        get default() {
          return _default;
        }
      });
      var UTF8_ENCODING = "utf8";
      var UTF_8_ENCODING = "utf-8";
      var BASE64_ENCODING = "base64";
      var _default = {
        UTF8_ENCODING,
        UTF_8_ENCODING,
        BASE64_ENCODING
      };
    }
  });

  // node_modules/necessary/lib/jsonTypes.js
  var require_jsonTypes = __commonJS({
    "node_modules/necessary/lib/jsonTypes.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get ARRAY_JSON_TYPE() {
          return ARRAY_JSON_TYPE;
        },
        get BOOLEAN_JSON_TYPE() {
          return BOOLEAN_JSON_TYPE;
        },
        get NUMBER_JSON_TYPE() {
          return NUMBER_JSON_TYPE;
        },
        get OBJECT_JSON_TYPE() {
          return OBJECT_JSON_TYPE;
        },
        get PRIMITIVE_JSON_TYPE() {
          return PRIMITIVE_JSON_TYPE;
        },
        get STRING_JSON_TYPE() {
          return STRING_JSON_TYPE;
        },
        get default() {
          return _default;
        }
      });
      var ARRAY_JSON_TYPE = "array";
      var OBJECT_JSON_TYPE = "object";
      var STRING_JSON_TYPE = "string";
      var NUMBER_JSON_TYPE = "number";
      var BOOLEAN_JSON_TYPE = "boolean";
      var PRIMITIVE_JSON_TYPE = "primitive";
      var _default = {
        ARRAY_JSON_TYPE,
        OBJECT_JSON_TYPE,
        STRING_JSON_TYPE,
        NUMBER_JSON_TYPE,
        BOOLEAN_JSON_TYPE,
        PRIMITIVE_JSON_TYPE
      };
    }
  });

  // node_modules/necessary/lib/characters.js
  var require_characters = __commonJS({
    "node_modules/necessary/lib/characters.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get AMPERSAND_CHARACTER() {
          return AMPERSAND_CHARACTER;
        },
        get ASTERISK_CHARACTER() {
          return ASTERISK_CHARACTER;
        },
        get BACKSLASH_CHARACTER() {
          return BACKSLASH_CHARACTER;
        },
        get BACKSPACE_CHARACTER() {
          return BACKSPACE_CHARACTER;
        },
        get BACKTICK_DELIMITER() {
          return BACKTICK_DELIMITER;
        },
        get BAR_CHARACTER() {
          return BAR_CHARACTER;
        },
        get CARRIAGE_RETURN_CHARACTER() {
          return CARRIAGE_RETURN_CHARACTER;
        },
        get CLOSING_BRACKET_CHARACTER() {
          return CLOSING_BRACKET_CHARACTER;
        },
        get CLOSING_CURLY_BRACKET_CHARACTER() {
          return CLOSING_CURLY_BRACKET_CHARACTER;
        },
        get CLOSING_SQUARE_BRACKET_CHARACTER() {
          return CLOSING_SQUARE_BRACKET_CHARACTER;
        },
        get COLON_CHARACTER() {
          return COLON_CHARACTER;
        },
        get COMMA_CHARACTER() {
          return COMMA_CHARACTER;
        },
        get CTRL_C_CHARACTER() {
          return CTRL_C_CHARACTER;
        },
        get DASH_CHARACTER() {
          return DASH_CHARACTER;
        },
        get DOLLAR_CHARACTER() {
          return DOLLAR_CHARACTER;
        },
        get DOWN_CHARACTER() {
          return DOWN_CHARACTER;
        },
        get ESCAPE_CHARACTER() {
          return ESCAPE_CHARACTER;
        },
        get ETX_CHARACTER() {
          return ETX_CHARACTER;
        },
        get EXCLAMATION_MARK_CHARACTER() {
          return EXCLAMATION_MARK_CHARACTER;
        },
        get FORWARD_SLASH_CHARACTER() {
          return FORWARD_SLASH_CHARACTER;
        },
        get HAT_CHARACTER() {
          return HAT_CHARACTER;
        },
        get LEFT_CHARACTER() {
          return LEFT_CHARACTER;
        },
        get NEW_LINE_CHARACTER() {
          return NEW_LINE_CHARACTER;
        },
        get OPENING_BRACKET_CHARACTER() {
          return OPENING_BRACKET_CHARACTER;
        },
        get OPENING_CURLY_BRACKET_CHARACTER() {
          return OPENING_CURLY_BRACKET_CHARACTER;
        },
        get OPENING_SQUARE_BRACKET_CHARACTER() {
          return OPENING_SQUARE_BRACKET_CHARACTER;
        },
        get PERIOD_CHARACTER() {
          return PERIOD_CHARACTER;
        },
        get PLUS_CHARACTER() {
          return PLUS_CHARACTER;
        },
        get QUESTION_MARK_CHARACTER() {
          return QUESTION_MARK_CHARACTER;
        },
        get RIGHT_CHARACTER() {
          return RIGHT_CHARACTER;
        },
        get SPACE_CHARACTER() {
          return SPACE_CHARACTER;
        },
        get UP_CHARACTER() {
          return UP_CHARACTER;
        },
        get WILDCARD_CHARACTER() {
          return WILDCARD_CHARACTER;
        },
        get default() {
          return _default;
        }
      });
      var UP_CHARACTER = "\x1B[A";
      var ETX_CHARACTER = "";
      var BAR_CHARACTER = "|";
      var HAT_CHARACTER = "^";
      var PLUS_CHARACTER = "+";
      var DASH_CHARACTER = "-";
      var DOWN_CHARACTER = "\x1B[B";
      var LEFT_CHARACTER = "\x1B[D";
      var RIGHT_CHARACTER = "\x1B[C";
      var SPACE_CHARACTER = " ";
      var COMMA_CHARACTER = ",";
      var COLON_CHARACTER = ":";
      var PERIOD_CHARACTER = ".";
      var DOLLAR_CHARACTER = "$";
      var CTRL_C_CHARACTER = "^C";
      var ESCAPE_CHARACTER = "\x1B";
      var ASTERISK_CHARACTER = "*";
      var WILDCARD_CHARACTER = "*";
      var BACKTICK_DELIMITER = "`";
      var NEW_LINE_CHARACTER = "\n";
      var AMPERSAND_CHARACTER = "&";
      var BACKSLASH_CHARACTER = "\\";
      var BACKSPACE_CHARACTER = String.fromCharCode(127);
      var QUESTION_MARK_CHARACTER = "?";
      var FORWARD_SLASH_CHARACTER = "/";
      var OPENING_BRACKET_CHARACTER = "(";
      var CLOSING_BRACKET_CHARACTER = ")";
      var CARRIAGE_RETURN_CHARACTER = "\r";
      var EXCLAMATION_MARK_CHARACTER = "!";
      var OPENING_CURLY_BRACKET_CHARACTER = "{";
      var CLOSING_CURLY_BRACKET_CHARACTER = "}";
      var OPENING_SQUARE_BRACKET_CHARACTER = "[";
      var CLOSING_SQUARE_BRACKET_CHARACTER = "]";
      var _default = {
        UP_CHARACTER,
        ETX_CHARACTER,
        BAR_CHARACTER,
        HAT_CHARACTER,
        PLUS_CHARACTER,
        DASH_CHARACTER,
        DOWN_CHARACTER,
        LEFT_CHARACTER,
        RIGHT_CHARACTER,
        SPACE_CHARACTER,
        COMMA_CHARACTER,
        COLON_CHARACTER,
        PERIOD_CHARACTER,
        DOLLAR_CHARACTER,
        CTRL_C_CHARACTER,
        ESCAPE_CHARACTER,
        ASTERISK_CHARACTER,
        WILDCARD_CHARACTER,
        BACKTICK_DELIMITER,
        NEW_LINE_CHARACTER,
        AMPERSAND_CHARACTER,
        BACKSLASH_CHARACTER,
        BACKSPACE_CHARACTER,
        QUESTION_MARK_CHARACTER,
        FORWARD_SLASH_CHARACTER,
        OPENING_BRACKET_CHARACTER,
        CLOSING_BRACKET_CHARACTER,
        CARRIAGE_RETURN_CHARACTER,
        EXCLAMATION_MARK_CHARACTER,
        OPENING_CURLY_BRACKET_CHARACTER,
        CLOSING_CURLY_BRACKET_CHARACTER,
        OPENING_SQUARE_BRACKET_CHARACTER,
        CLOSING_SQUARE_BRACKET_CHARACTER
      };
    }
  });

  // node_modules/necessary/lib/statusCodes.js
  var require_statusCodes = __commonJS({
    "node_modules/necessary/lib/statusCodes.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get BAD_GATEWAY_502_STATUS_CODE() {
          return BAD_GATEWAY_502_STATUS_CODE;
        },
        get BAD_REQUEST_400_STATUS_CODE() {
          return BAD_REQUEST_400_STATUS_CODE;
        },
        get CONFLICT_409_STATUS_CODE() {
          return CONFLICT_409_STATUS_CODE;
        },
        get CREATED_201_STATUS_CODE() {
          return CREATED_201_STATUS_CODE;
        },
        get FORBIDDEN_403_STATUS_CODE() {
          return FORBIDDEN_403_STATUS_CODE;
        },
        get FOUND_302_STATUS_CODE() {
          return FOUND_302_STATUS_CODE;
        },
        get INTERNAL_SERVER_ERROR_500_STATUS_CODE() {
          return INTERNAL_SERVER_ERROR_500_STATUS_CODE;
        },
        get METHOD_NOT_ALLOWED_405_STATUS_CODE() {
          return METHOD_NOT_ALLOWED_405_STATUS_CODE;
        },
        get NOT_ACCEPTABLE_406_STATUS_CODE() {
          return NOT_ACCEPTABLE_406_STATUS_CODE;
        },
        get NOT_FOUND_404_STATUS_CODE() {
          return NOT_FOUND_404_STATUS_CODE;
        },
        get NO_CONTENT_204_STATUS_CODE() {
          return NO_CONTENT_204_STATUS_CODE;
        },
        get OK_200_STATUS_CODE() {
          return OK_200_STATUS_CODE;
        },
        get REQUEST_TIMEOUT_408_STATUS_CODE() {
          return REQUEST_TIMEOUT_408_STATUS_CODE;
        },
        get SEE_OTHER_303_STATUS_CODE() {
          return SEE_OTHER_303_STATUS_CODE;
        },
        get SERVICE_UNAVAILABLE_503_STATUS_CODE() {
          return SERVICE_UNAVAILABLE_503_STATUS_CODE;
        },
        get TOO_MANY_REQUESTS_429_STATUS_CODE() {
          return TOO_MANY_REQUESTS_429_STATUS_CODE;
        },
        get UNAUTHORIZED_401_STATUS_CODE() {
          return UNAUTHORIZED_401_STATUS_CODE;
        },
        get UNPROCESSABLE_ENTITY_422_STATUS_CODE() {
          return UNPROCESSABLE_ENTITY_422_STATUS_CODE;
        },
        get ZERO_0_STATUS_CODE() {
          return ZERO_0_STATUS_CODE;
        },
        get default() {
          return _default;
        }
      });
      var ZERO_0_STATUS_CODE = 0;
      var OK_200_STATUS_CODE = 200;
      var FOUND_302_STATUS_CODE = 302;
      var CREATED_201_STATUS_CODE = 201;
      var CONFLICT_409_STATUS_CODE = 409;
      var SEE_OTHER_303_STATUS_CODE = 303;
      var FORBIDDEN_403_STATUS_CODE = 403;
      var NOT_FOUND_404_STATUS_CODE = 404;
      var NO_CONTENT_204_STATUS_CODE = 204;
      var BAD_GATEWAY_502_STATUS_CODE = 502;
      var BAD_REQUEST_400_STATUS_CODE = 400;
      var UNAUTHORIZED_401_STATUS_CODE = 401;
      var NOT_ACCEPTABLE_406_STATUS_CODE = 406;
      var REQUEST_TIMEOUT_408_STATUS_CODE = 408;
      var TOO_MANY_REQUESTS_429_STATUS_CODE = 429;
      var METHOD_NOT_ALLOWED_405_STATUS_CODE = 405;
      var SERVICE_UNAVAILABLE_503_STATUS_CODE = 503;
      var UNPROCESSABLE_ENTITY_422_STATUS_CODE = 422;
      var INTERNAL_SERVER_ERROR_500_STATUS_CODE = 500;
      var _default = {
        ZERO_0_STATUS_CODE,
        OK_200_STATUS_CODE,
        FOUND_302_STATUS_CODE,
        CREATED_201_STATUS_CODE,
        CONFLICT_409_STATUS_CODE,
        SEE_OTHER_303_STATUS_CODE,
        FORBIDDEN_403_STATUS_CODE,
        NOT_FOUND_404_STATUS_CODE,
        NO_CONTENT_204_STATUS_CODE,
        BAD_GATEWAY_502_STATUS_CODE,
        BAD_REQUEST_400_STATUS_CODE,
        UNAUTHORIZED_401_STATUS_CODE,
        NOT_ACCEPTABLE_406_STATUS_CODE,
        REQUEST_TIMEOUT_408_STATUS_CODE,
        TOO_MANY_REQUESTS_429_STATUS_CODE,
        METHOD_NOT_ALLOWED_405_STATUS_CODE,
        SERVICE_UNAVAILABLE_503_STATUS_CODE,
        UNPROCESSABLE_ENTITY_422_STATUS_CODE,
        INTERNAL_SERVER_ERROR_500_STATUS_CODE
      };
    }
  });

  // node_modules/necessary/lib/contentTypes.js
  var require_contentTypes = __commonJS({
    "node_modules/necessary/lib/contentTypes.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get APPLICATION_JSON_CHARSET_UTF_8_CONTENT_TYPE() {
          return APPLICATION_JSON_CHARSET_UTF_8_CONTENT_TYPE;
        },
        get APPLICATION_JSON_CONTENT_TYPE() {
          return APPLICATION_JSON_CONTENT_TYPE;
        },
        get APPLICATION_OCTET_STREAM_CONTENT_TYPE() {
          return APPLICATION_OCTET_STREAM_CONTENT_TYPE;
        },
        get APPLICATION_X_WWW_FORM_ENCODED_CHARSET_UTF_8_CONTENT_TYPE() {
          return APPLICATION_X_WWW_FORM_ENCODED_CHARSET_UTF_8_CONTENT_TYPE;
        },
        get APPLICATION_X_WWW_FORM_ENCODED_CONTENT_TYPE() {
          return APPLICATION_X_WWW_FORM_ENCODED_CONTENT_TYPE;
        },
        get IMAGE_ICON_CONTENT_TYPE() {
          return IMAGE_ICON_CONTENT_TYPE;
        },
        get IMAGE_JPEG_CONTENT_TYPE() {
          return IMAGE_JPEG_CONTENT_TYPE;
        },
        get IMAGE_PNG_CONTENT_TYPE() {
          return IMAGE_PNG_CONTENT_TYPE;
        },
        get IMAGE_SVG_CONTENT_TYPE() {
          return IMAGE_SVG_CONTENT_TYPE;
        },
        get TEXT_CSS_CONTENT_TYPE() {
          return TEXT_CSS_CONTENT_TYPE;
        },
        get TEXT_HTML_CHARSET_UTF_8_CONTENT_TYPE() {
          return TEXT_HTML_CHARSET_UTF_8_CONTENT_TYPE;
        },
        get TEXT_HTML_CONTENT_TYPE() {
          return TEXT_HTML_CONTENT_TYPE;
        },
        get TEXT_JAVASCRIPT_CONTENT_TYPE() {
          return TEXT_JAVASCRIPT_CONTENT_TYPE;
        },
        get TEXT_PLAIN_CHARSET_UTF_8_CONTENT_TYPE() {
          return TEXT_PLAIN_CHARSET_UTF_8_CONTENT_TYPE;
        },
        get TEXT_PLAIN_CONTENT_TYPE() {
          return TEXT_PLAIN_CONTENT_TYPE;
        },
        get default() {
          return _default;
        }
      });
      var IMAGE_PNG_CONTENT_TYPE = "image/png";
      var IMAGE_SVG_CONTENT_TYPE = "image/svg+xml";
      var IMAGE_JPEG_CONTENT_TYPE = "image/jpeg";
      var IMAGE_ICON_CONTENT_TYPE = "image/x-icon";
      var TEXT_CSS_CONTENT_TYPE = "text/css";
      var TEXT_HTML_CONTENT_TYPE = "text/html";
      var TEXT_PLAIN_CONTENT_TYPE = "text/plain";
      var TEXT_JAVASCRIPT_CONTENT_TYPE = "text/javascript";
      var TEXT_HTML_CHARSET_UTF_8_CONTENT_TYPE = "text/html; charset=utf-8";
      var TEXT_PLAIN_CHARSET_UTF_8_CONTENT_TYPE = "text/plain; charset=utf-8";
      var APPLICATION_JSON_CONTENT_TYPE = "application/json";
      var APPLICATION_OCTET_STREAM_CONTENT_TYPE = "application/octet-stream";
      var APPLICATION_X_WWW_FORM_ENCODED_CONTENT_TYPE = "application/x-www-form-urlencoded";
      var APPLICATION_JSON_CHARSET_UTF_8_CONTENT_TYPE = "application/json; charset=utf-8";
      var APPLICATION_X_WWW_FORM_ENCODED_CHARSET_UTF_8_CONTENT_TYPE = "application/x-www-form-urlencoded; charset=utf-8";
      var _default = {
        IMAGE_PNG_CONTENT_TYPE,
        IMAGE_SVG_CONTENT_TYPE,
        IMAGE_JPEG_CONTENT_TYPE,
        IMAGE_ICON_CONTENT_TYPE,
        TEXT_CSS_CONTENT_TYPE,
        TEXT_HTML_CONTENT_TYPE,
        TEXT_PLAIN_CONTENT_TYPE,
        TEXT_JAVASCRIPT_CONTENT_TYPE,
        TEXT_HTML_CHARSET_UTF_8_CONTENT_TYPE,
        TEXT_PLAIN_CHARSET_UTF_8_CONTENT_TYPE,
        APPLICATION_JSON_CONTENT_TYPE,
        APPLICATION_OCTET_STREAM_CONTENT_TYPE,
        APPLICATION_JSON_CHARSET_UTF_8_CONTENT_TYPE,
        APPLICATION_X_WWW_FORM_ENCODED_CONTENT_TYPE,
        APPLICATION_X_WWW_FORM_ENCODED_CHARSET_UTF_8_CONTENT_TYPE
      };
    }
  });

  // node_modules/necessary/lib/statusMessages.js
  var require_statusMessages = __commonJS({
    "node_modules/necessary/lib/statusMessages.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get BAD_GATEWAY_502_STATUS_MESSAGE() {
          return BAD_GATEWAY_502_STATUS_MESSAGE;
        },
        get BAD_REQUEST_400_STATUS_MESSAGE() {
          return BAD_REQUEST_400_STATUS_MESSAGE;
        },
        get CONFLICT_409_STATUS_MESSAGE() {
          return CONFLICT_409_STATUS_MESSAGE;
        },
        get CREATED_201_STATUS_MESSAGE() {
          return CREATED_201_STATUS_MESSAGE;
        },
        get FORBIDDEN_403_STATUS_MESSAGE() {
          return FORBIDDEN_403_STATUS_MESSAGE;
        },
        get FOUND_302_STATUS_MESSAGE() {
          return FOUND_302_STATUS_MESSAGE;
        },
        get INTERNAL_SERVER_ERROR_500_STATUS_MESSAGE() {
          return INTERNAL_SERVER_ERROR_500_STATUS_MESSAGE;
        },
        get METHOD_NOT_ALLOWED_405_STATUS_MESSAGE() {
          return METHOD_NOT_ALLOWED_405_STATUS_MESSAGE;
        },
        get NOT_ACCEPTABLE_406_STATUS_MESSAGE() {
          return NOT_ACCEPTABLE_406_STATUS_MESSAGE;
        },
        get NOT_FOUND_404_STATUS_MESSAGE() {
          return NOT_FOUND_404_STATUS_MESSAGE;
        },
        get NO_CONTENT_204_STATUS_MESSAGE() {
          return NO_CONTENT_204_STATUS_MESSAGE;
        },
        get OK_200_STATUS_MESSAGE() {
          return OK_200_STATUS_MESSAGE;
        },
        get REQUEST_TIMEOUT_408_STATUS_MESSAGE() {
          return REQUEST_TIMEOUT_408_STATUS_MESSAGE;
        },
        get SEE_OTHER_303_STATUS_MESSAGE() {
          return SEE_OTHER_303_STATUS_MESSAGE;
        },
        get SERVICE_UNAVAILABLE_503_STATUS_MESSAGE() {
          return SERVICE_UNAVAILABLE_503_STATUS_MESSAGE;
        },
        get TOO_MANY_REQUESTS_429_STATUS_MESSAGE() {
          return TOO_MANY_REQUESTS_429_STATUS_MESSAGE;
        },
        get UNAUTHORIZED_401_STATUS_MESSAGE() {
          return UNAUTHORIZED_401_STATUS_MESSAGE;
        },
        get UNPROCESSABLE_ENTITY_422_STATUS_MESSAGE() {
          return UNPROCESSABLE_ENTITY_422_STATUS_MESSAGE;
        },
        get ZERO_0_STATUS_MESSAGE() {
          return ZERO_0_STATUS_MESSAGE;
        },
        get default() {
          return _default;
        }
      });
      var ZERO_0_STATUS_MESSAGE = "";
      var OK_200_STATUS_MESSAGE = "OK";
      var FOUND_302_STATUS_MESSAGE = "Found";
      var CREATED_201_STATUS_MESSAGE = "Created";
      var CONFLICT_409_STATUS_MESSAGE = "Conflict";
      var SEE_OTHER_303_STATUS_MESSAGE = "See other";
      var FORBIDDEN_403_STATUS_MESSAGE = "Forbidden";
      var NOT_FOUND_404_STATUS_MESSAGE = "Not found";
      var NO_CONTENT_204_STATUS_MESSAGE = "No content";
      var BAD_GATEWAY_502_STATUS_MESSAGE = "Bad gateway";
      var BAD_REQUEST_400_STATUS_MESSAGE = "Bad request";
      var UNAUTHORIZED_401_STATUS_MESSAGE = "Unauthorized";
      var NOT_ACCEPTABLE_406_STATUS_MESSAGE = "Not Acceptable";
      var REQUEST_TIMEOUT_408_STATUS_MESSAGE = "Request timeout";
      var TOO_MANY_REQUESTS_429_STATUS_MESSAGE = "Too many requests";
      var METHOD_NOT_ALLOWED_405_STATUS_MESSAGE = "Method not allowed";
      var SERVICE_UNAVAILABLE_503_STATUS_MESSAGE = "Service unavailable";
      var UNPROCESSABLE_ENTITY_422_STATUS_MESSAGE = "Unprocessable Entity";
      var INTERNAL_SERVER_ERROR_500_STATUS_MESSAGE = "Internal server error";
      var _default = {
        ZERO_0_STATUS_MESSAGE,
        OK_200_STATUS_MESSAGE,
        FOUND_302_STATUS_MESSAGE,
        CREATED_201_STATUS_MESSAGE,
        CONFLICT_409_STATUS_MESSAGE,
        SEE_OTHER_303_STATUS_MESSAGE,
        FORBIDDEN_403_STATUS_MESSAGE,
        NOT_FOUND_404_STATUS_MESSAGE,
        NO_CONTENT_204_STATUS_MESSAGE,
        BAD_GATEWAY_502_STATUS_MESSAGE,
        BAD_REQUEST_400_STATUS_MESSAGE,
        UNAUTHORIZED_401_STATUS_MESSAGE,
        NOT_ACCEPTABLE_406_STATUS_MESSAGE,
        REQUEST_TIMEOUT_408_STATUS_MESSAGE,
        TOO_MANY_REQUESTS_429_STATUS_MESSAGE,
        METHOD_NOT_ALLOWED_405_STATUS_MESSAGE,
        SERVICE_UNAVAILABLE_503_STATUS_MESSAGE,
        UNPROCESSABLE_ENTITY_422_STATUS_MESSAGE,
        INTERNAL_SERVER_ERROR_500_STATUS_MESSAGE
      };
    }
  });

  // node_modules/necessary/lib/constants.js
  var require_constants2 = __commonJS({
    "node_modules/necessary/lib/constants.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get CLOSE() {
          return CLOSE;
        },
        get DATA() {
          return DATA;
        },
        get DEFAULT() {
          return DEFAULT;
        },
        get EMPTY_STRING() {
          return EMPTY_STRING;
        },
        get END() {
          return END;
        },
        get ENVIRONMENT() {
          return ENVIRONMENT;
        },
        get ERROR() {
          return ERROR;
        },
        get FUNCTION() {
          return FUNCTION;
        },
        get OBJECT_OBJECT() {
          return OBJECT_OBJECT;
        },
        get PACKAGE_JSON() {
          return PACKAGE_JSON;
        },
        get STRING() {
          return STRING;
        },
        get ZERO() {
          return ZERO;
        }
      });
      var END = "end";
      var ZERO = "0";
      var DATA = "data";
      var ERROR = "error";
      var CLOSE = "close";
      var STRING = "string";
      var DEFAULT = "default";
      var FUNCTION = "function";
      var ENVIRONMENT = "ENVIRONMENT";
      var EMPTY_STRING = "";
      var PACKAGE_JSON = "package.json";
      var OBJECT_OBJECT = "[object Object]";
    }
  });

  // node_modules/necessary/lib/utilities/array.js
  var require_array = __commonJS({
    "node_modules/necessary/lib/utilities/array.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get augment() {
          return augment;
        },
        get back() {
          return back;
        },
        get backwardsEvery() {
          return backwardsEvery;
        },
        get backwardsFind() {
          return backwardsFind;
        },
        get backwardsFindIndex() {
          return backwardsFindIndex;
        },
        get backwardsForEach() {
          return backwardsForEach;
        },
        get backwardsReduce() {
          return backwardsReduce;
        },
        get backwardsSome() {
          return backwardsSome;
        },
        get clear() {
          return clear;
        },
        get clone() {
          return clone;
        },
        get combine() {
          return combine;
        },
        get compare() {
          return compare;
        },
        get compress() {
          return compress;
        },
        get concat() {
          return concat;
        },
        get copy() {
          return copy;
        },
        get correlate() {
          return correlate;
        },
        get default() {
          return _default;
        },
        get each() {
          return each;
        },
        get eighth() {
          return eighth;
        },
        get eighthLast() {
          return eighthLast;
        },
        get extract() {
          return extract;
        },
        get fifth() {
          return fifth;
        },
        get fifthLast() {
          return fifthLast;
        },
        get filter() {
          return filter;
        },
        get find() {
          return find;
        },
        get first() {
          return first;
        },
        get firstLast() {
          return firstLast;
        },
        get forwardsEvery() {
          return forwardsEvery;
        },
        get forwardsFind() {
          return forwardsFind;
        },
        get forwardsFindIndex() {
          return forwardsFindIndex;
        },
        get forwardsForEach() {
          return forwardsForEach;
        },
        get forwardsReduce() {
          return forwardsReduce;
        },
        get forwardsSome() {
          return forwardsSome;
        },
        get fourth() {
          return fourth;
        },
        get fourthLast() {
          return fourthLast;
        },
        get front() {
          return front;
        },
        get head() {
          return head;
        },
        get intersection() {
          return intersection;
        },
        get last() {
          return last;
        },
        get leftDifference() {
          return leftDifference;
        },
        get match() {
          return match;
        },
        get merge() {
          return merge;
        },
        get ninth() {
          return ninth;
        },
        get ninthLast() {
          return ninthLast;
        },
        get one() {
          return one;
        },
        get patch() {
          return patch;
        },
        get prune() {
          return prune;
        },
        get push() {
          return push;
        },
        get replace() {
          return replace;
        },
        get resolve() {
          return resolve;
        },
        get reverse() {
          return reverse;
        },
        get rightDifference() {
          return rightDifference;
        },
        get second() {
          return second;
        },
        get secondLast() {
          return secondLast;
        },
        get separate() {
          return separate;
        },
        get seventh() {
          return seventh;
        },
        get seventhLast() {
          return seventhLast;
        },
        get sixth() {
          return sixth;
        },
        get sixthLast() {
          return sixthLast;
        },
        get splice() {
          return splice;
        },
        get tail() {
          return tail;
        },
        get tenth() {
          return tenth;
        },
        get third() {
          return third;
        },
        get thirdLast() {
          return thirdLast;
        },
        get union() {
          return union;
        },
        get unshift() {
          return unshift;
        },
        get zip() {
          return zip;
        }
      });
      function first(array) {
        return array[0];
      }
      function second(array) {
        return array[1];
      }
      function third(array) {
        return array[2];
      }
      function fourth(array) {
        return array[3];
      }
      function fifth(array) {
        return array[4];
      }
      function sixth(array) {
        return array[5];
      }
      function seventh(array) {
        return array[6];
      }
      function eighth(array) {
        return array[7];
      }
      function ninth(array) {
        return array[8];
      }
      function tenth(array) {
        return array[9];
      }
      function firstLast(array) {
        return array[array.length - 1];
      }
      function secondLast(array) {
        return array[array.length - 2];
      }
      function thirdLast(array) {
        return array[array.length - 3];
      }
      function fourthLast(array) {
        return array[array.length - 4];
      }
      function fifthLast(array) {
        return array[array.length - 5];
      }
      function sixthLast(array) {
        return array[array.length - 6];
      }
      function seventhLast(array) {
        return array[array.length - 7];
      }
      function eighthLast(array) {
        return array[array.length - 8];
      }
      function ninthLast(array) {
        return array[array.length - 9];
      }
      function last(array) {
        return array[array.length - 1];
      }
      function head(array) {
        return array.slice(0, 1);
      }
      function tail(array) {
        return array.slice(1);
      }
      function back(array) {
        return array.slice(-1);
      }
      function front(array) {
        return array.slice(0, -1);
      }
      function push(arrayA, arrayB) {
        return Array.prototype.push.apply(arrayA, arrayB);
      }
      function unshift(arrayA, arrayB) {
        return Array.prototype.unshift.apply(arrayA, arrayB);
      }
      function merge(arrayA, arrayB) {
        Array.prototype.push.apply(arrayA, arrayB);
      }
      function concat(arrayA, elementOrArray2) {
        const arrayB = Array.isArray(elementOrArray2) ? elementOrArray2 : [
          elementOrArray2
        ];
        Array.prototype.push.apply(arrayA, arrayB);
      }
      function splice(arrayA, start, deleteCount = Infinity, arrayB = []) {
        return Array.prototype.splice.call(arrayA, start, deleteCount, ...arrayB);
      }
      function clear(array) {
        const start = 0;
        return Array.prototype.splice.call(array, start);
      }
      function clone(array) {
        const start = 0;
        return Array.prototype.slice.call(array, start);
      }
      function reverse(array) {
        const start = 0;
        return Array.prototype.slice.call(array, start).reverse();
      }
      function copy(arrayA, arrayB) {
        const start = 0, deleteCount = arrayB.length;
        Array.prototype.splice.call(arrayA, start, deleteCount, ...arrayB);
      }
      function filter(array, callback) {
        const deletedElements = [], arrayLength = array.length;
        for (let index = arrayLength - 1; index >= 0; index--) {
          const element = array[index], passed = callback(element, index);
          if (!passed) {
            const start = index, deleteCount = 1, deletedElement = Array.prototype.splice.call(array, start, deleteCount).pop();
            deletedElements.unshift(deletedElement);
          }
        }
        return deletedElements;
      }
      function prune(array, callback) {
        let deletedElement = void 0;
        Array.prototype.some.call(array, (element, index) => {
          const passed = callback(element, index);
          if (!passed) {
            const start = index, deleteCount = 1;
            deletedElement = Array.prototype.splice.call(array, start, deleteCount).pop();
            return true;
          }
        });
        return deletedElement;
      }
      function extract(array, callback) {
        let deletedElement = void 0;
        Array.prototype.some.call(array, (element, index) => {
          const passed = callback(element, index);
          if (passed) {
            const start = index, deleteCount = 1;
            deletedElement = Array.prototype.splice.call(array, start, deleteCount).pop();
            return true;
          }
        });
        return deletedElement;
      }
      function compress(array, callback) {
        let indexB = 0, arrayLength = array.length;
        while (indexB < arrayLength) {
          const elementB = array[indexB];
          for (let indexA = arrayLength - 1; indexA > indexB; indexA--) {
            const elementA = array[indexA], passed = callback(elementA, elementB);
            if (!passed) {
              const start = indexA, deleteCount = 1;
              Array.prototype.splice.call(array, start, deleteCount);
            }
          }
          indexB++;
          arrayLength = array.length;
        }
      }
      function one(array, callback) {
        let found = false;
        const arrayLength = array.length;
        for (let index = 0; index < arrayLength; index++) {
          const element = array[index], passed = callback(element, index);
          if (passed) {
            if (!found) {
              found = true;
            } else {
              found = false;
              break;
            }
          }
        }
        return found;
      }
      function each(array, callback) {
        let found = false;
        const arrayLength = array.length;
        for (let index = 0; index < arrayLength; index++) {
          const element = array[index], passed = callback(element, index);
          if (passed) {
            found = true;
          } else {
            found = false;
            break;
          }
        }
        return found;
      }
      function find(array, callback) {
        const elements = [], arrayLength = array.length;
        for (let index = 0; index < arrayLength; index++) {
          const element = array[index], passed = callback(element, index);
          if (passed) {
            elements.push(element);
          }
        }
        return elements;
      }
      function patch(arrayA, elementB, callback) {
        let found = false;
        const arrayALength = arrayA.length;
        for (let index = 0; index < arrayALength; index++) {
          const elementA = arrayA[index], passed = callback(elementA, index);
          if (passed) {
            Array.prototype.push.call(arrayA, elementB);
            found = true;
            break;
          }
        }
        return found;
      }
      function replace(arrayA, elementB, callback) {
        let found = false;
        const arrayALength = arrayA.length;
        for (let index = 0; index < arrayALength; index++) {
          const elementA = arrayA[index], passed = callback(elementA, index);
          if (passed) {
            const start = index, deleteCount = 1;
            Array.prototype.splice.call(arrayA, start, deleteCount, elementB);
            found = true;
            break;
          }
        }
        return found;
      }
      function zip(arrayA, arrayB, callback) {
        const array = Array.prototype.map.call(arrayA, (elementA, index) => {
          const elementB = arrayB[index], element = callback(elementA, elementB, index);
          return element;
        });
        return array;
      }
      function match(arrayA, arrayB, callback) {
        let matches = false;
        const arrayALength = arrayA.length, arrayBLength = arrayB.length;
        if (arrayALength === arrayBLength) {
          matches = Array.prototype.every.call(arrayA, (elementA, index) => {
            const elementB = arrayB[index], passed = callback(elementA, elementB, index);
            if (passed) {
              return true;
            }
          });
        }
        return matches;
      }
      function compare(arrayA, arrayB, callback) {
        let compares = false;
        const arrayALength = arrayA.length, arrayBLength = arrayB.length;
        if (arrayALength === arrayBLength) {
          arrayB = clone(arrayB);
          compares = Array.prototype.every.call(arrayA, (elementA) => {
            const elementB = extract(arrayB, (elementB2) => {
              const passed = callback(elementA, elementB2);
              if (passed) {
                return true;
              }
            });
            if (elementB !== void 0) {
              return true;
            }
          });
        }
        return compares;
      }
      function correlate(arrayA, arrayB, callback) {
        let correlates;
        arrayB = clone(arrayB);
        correlates = Array.prototype.every.call(arrayA, (elementA) => {
          const elementB = extract(arrayB, (elementB2) => {
            const passed = callback(elementA, elementB2);
            if (passed) {
              return true;
            }
          });
          if (elementB !== void 0) {
            return true;
          }
        });
        return correlates;
      }
      function resolve(arrayA, arrayB, callback) {
        let resolved;
        arrayA = clone(arrayA);
        for (; ; ) {
          const arrayALength2 = arrayA.length;
          if (arrayALength2 === 0) {
            break;
          }
          let resolved2 = false;
          Array.prototype.forEach.call(arrayA, (elementA) => {
            const passed = callback(elementA);
            if (passed) {
              const elementB = elementA;
              Array.prototype.push.call(arrayB, elementB);
              resolved2 = true;
            }
          });
          if (!resolved2) {
            break;
          }
          filter(arrayA, (elementA) => {
            const arrayBIncludesElementA = Array.prototype.includes.call(arrayB, elementA);
            if (!arrayBIncludesElementA) {
              return true;
            }
          });
        }
        const arrayALength = arrayA.length;
        resolved = arrayALength === 0;
        return resolved;
      }
      function combine(arrayA, arrayB, callback) {
        arrayA = Array.prototype.slice.call(arrayA);
        arrayB = Array.prototype.slice.call(arrayB);
        const array = [
          ...arrayA,
          ...arrayB
        ];
        compress(array, callback);
        return array;
      }
      function augment(arrayA, arrayB, callback) {
        const arrayBLength = arrayB.length;
        for (let index = 0; index < arrayBLength; index++) {
          const element = arrayB[index], passed = callback(element, index);
          if (passed) {
            Array.prototype.push.call(arrayA, element);
          }
        }
      }
      function separate(array, arrayA, arrayB, callback) {
        const arrayLength = array.length;
        for (let index = 0; index < arrayLength; index++) {
          const element = array[index], passed = callback(element, index);
          if (passed) {
            Array.prototype.push.call(arrayA, element);
          } else {
            Array.prototype.push.call(arrayB, element);
          }
        }
      }
      function union(arrayA, arrayB, callback) {
        arrayA = Array.prototype.slice.call(arrayA);
        arrayB = Array.prototype.slice.call(arrayB);
        const combinedArray = [
          ...arrayA,
          ...arrayB
        ];
        const array = [], combinedArrayLength = combinedArray.length;
        for (let index = 0; index < combinedArrayLength; index++) {
          let found = false;
          const arrayLength = array.length, combinedElement = combinedArray[index];
          for (let arrayIndex = 0; arrayIndex < arrayLength; arrayIndex++) {
            const element = array[arrayIndex], passed = callback(element, combinedElement);
            if (passed) {
              found = true;
              break;
            }
          }
          if (!found) {
            Array.prototype.push.call(array, combinedElement);
          }
        }
        return array;
      }
      function intersection(arrayA, arrayB, callback) {
        const array = [], arrayALength = arrayA.length;
        for (let indexA = 0; indexA < arrayALength; indexA++) {
          let found = false;
          const elementA = arrayA[indexA], arrayBLength = arrayB.length;
          for (let indexB = 0; indexB < arrayBLength; indexB++) {
            const elementB = arrayB[indexB], passed = callback(elementA, elementB);
            if (passed) {
              found = true;
              break;
            }
          }
          if (found) {
            Array.prototype.push.call(array, elementA);
          }
        }
        return array;
      }
      function leftDifference(arrayA, arrayB, callback) {
        const array = [], arrayALength = arrayA.length;
        for (let indexA = 0; indexA < arrayALength; indexA++) {
          let found = false;
          const elementA = arrayA[indexA], arrayBLength = arrayB.length;
          for (let indexB = 0; indexB < arrayBLength; indexB++) {
            const elementB = arrayB[indexB], passed = callback(elementA, elementB);
            if (passed) {
              found = true;
              break;
            }
          }
          if (!found) {
            Array.prototype.push.call(array, elementA);
          }
        }
        return array;
      }
      function rightDifference(arrayA, arrayB, callback) {
        const array = [], arrayBLength = arrayB.length;
        for (let indexB = 0; indexB < arrayBLength; indexB++) {
          let found = false;
          const elementB = arrayB[indexB], arrayALength = arrayA.length;
          for (let indexA = 0; indexA < arrayALength; indexA++) {
            const elementA = arrayA[indexA], passed = callback(elementA, elementB);
            if (passed) {
              found = true;
              break;
            }
          }
          if (!found) {
            Array.prototype.push.call(array, elementB);
          }
        }
        return array;
      }
      function forwardsFind(array, callback) {
        const arrayLength = array.length;
        for (let index = 0; index < arrayLength; index++) {
          const element = array[index], passed = callback(element, index);
          if (passed) {
            return element;
          }
        }
        return void 0;
      }
      function backwardsFind(array, callback) {
        const arrayLength = array.length;
        for (let index = arrayLength - 1; index >= 0; index--) {
          const element = array[index], passed = callback(element, index);
          if (passed) {
            return element;
          }
        }
        return void 0;
      }
      function forwardsSome(array, callback) {
        const arrayLength = array.length;
        for (let index = 0; index < arrayLength; index++) {
          const element = array[index], passed = callback(element, index);
          if (passed) {
            return true;
          }
        }
        return false;
      }
      function backwardsSome(array, callback) {
        const arrayLength = array.length;
        for (let index = arrayLength - 1; index >= 0; index--) {
          const element = array[index], passed = callback(element, index);
          if (passed) {
            return true;
          }
        }
        return false;
      }
      function forwardsEvery(array, callback) {
        const arrayLength = array.length;
        for (let index = 0; index < arrayLength; index++) {
          const element = array[index], passed = callback(element, index);
          if (!passed) {
            return false;
          }
        }
        return true;
      }
      function backwardsEvery(array, callback) {
        const arrayLength = array.length;
        for (let index = arrayLength - 1; index >= 0; index--) {
          const element = array[index], passed = callback(element, index);
          if (!passed) {
            return false;
          }
        }
        return true;
      }
      function forwardsReduce(array, callback, initialValue) {
        let value = initialValue;
        const arrayLength = array.length;
        for (let index = 0; index < arrayLength; index++) {
          const element = array[index];
          value = callback(value, element, index);
        }
        return value;
      }
      function backwardsReduce(array, callback, initialValue) {
        let value = initialValue;
        const arrayLength = array.length;
        for (let index = arrayLength - 1; index >= 0; index--) {
          const element = array[index];
          value = callback(value, element, index);
        }
        return value;
      }
      function forwardsForEach(array, callback) {
        const arrayLength = array.length;
        for (let index = 0; index < arrayLength; index++) {
          const element = array[index];
          callback(element, index);
        }
      }
      function backwardsForEach(array, callback) {
        const arrayLength = array.length;
        for (let index = arrayLength - 1; index >= 0; index--) {
          const element = array[index];
          callback(element, index);
        }
      }
      function forwardsFindIndex(array, callback) {
        const arrayLength = array.length;
        for (let index = 0; index < arrayLength; index++) {
          const element = array[index], passed = callback(element, index);
          if (passed) {
            return index;
          }
        }
        return -1;
      }
      function backwardsFindIndex(array, callback) {
        const arrayLength = array.length;
        for (let index = arrayLength - 1; index >= 0; index--) {
          const element = array[index], passed = callback(element, index);
          if (passed) {
            return index;
          }
        }
        return -1;
      }
      var _default = {
        first,
        second,
        third,
        fourth,
        fifth,
        sixth,
        seventh,
        eighth,
        ninth,
        firstLast,
        secondLast,
        thirdLast,
        fourthLast,
        fifthLast,
        sixthLast,
        seventhLast,
        eighthLast,
        ninthLast,
        last,
        head,
        tail,
        back,
        front,
        push,
        unshift,
        concat,
        merge,
        clear,
        copy,
        zip,
        match,
        compare,
        correlate,
        resolve,
        one,
        each,
        find,
        clone,
        replace,
        splice,
        filter,
        prune,
        extract,
        patch,
        compress,
        combine,
        reverse,
        augment,
        separate,
        union,
        intersection,
        leftDifference,
        rightDifference,
        forwardsFind,
        backwardsFind,
        forwardsSome,
        backwardsSome,
        forwardsEvery,
        backwardsEvery,
        forwardsReduce,
        backwardsReduce,
        forwardsForEach,
        backwardsForEach,
        forwardsFindIndex,
        backwardsFindIndex
      };
    }
  });

  // node_modules/necessary/lib/utilities/path.js
  var require_path = __commonJS({
    "node_modules/necessary/lib/utilities/path.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get bottommostNameFromPath() {
          return bottommostNameFromPath;
        },
        get combinePaths() {
          return combinePaths;
        },
        get concatenatePaths() {
          return concatenatePaths;
        },
        get default() {
          return _default;
        },
        get isPathAbsolutePath() {
          return isPathAbsolutePath;
        },
        get isPathName() {
          return isPathName;
        },
        get isPathRelativePath() {
          return isPathRelativePath;
        },
        get isPathTopmostName() {
          return isPathTopmostName;
        },
        get isTopmostNameInAbsolutePath() {
          return isTopmostNameInAbsolutePath;
        },
        get pathWithoutBottommostNameFromPath() {
          return pathWithoutBottommostNameFromPath;
        },
        get pathWithoutTopmostDirectoryNameFromPath() {
          return pathWithoutTopmostDirectoryNameFromPath;
        },
        get topmostDirectoryNameFromPath() {
          return topmostDirectoryNameFromPath;
        },
        get topmostDirectoryPathFromPath() {
          return topmostDirectoryPathFromPath;
        }
      });
      var _constants = require_constants2();
      var _array = require_array();
      function isPathName(path) {
        path = path.replace(/^\//, _constants.EMPTY_STRING).replace(/\/$/, _constants.EMPTY_STRING);
        const pathName = /\//.test(path) === false;
        return pathName;
      }
      function isPathTopmostName(path) {
        const pathName = isPathName(path), pathAbsolutePath = isPathAbsolutePath(path), pathTopmostName = pathName && pathAbsolutePath;
        return pathTopmostName;
      }
      function isPathRelativePath(path) {
        const pathRelativePath = !/^\//.test(path);
        return pathRelativePath;
      }
      function isPathAbsolutePath(path) {
        const pathAbsolutePath = /^\//.test(path);
        return pathAbsolutePath;
      }
      function isTopmostNameInAbsolutePath(topmostName, absolutePath) {
        const regExp = new RegExp(`^${topmostName}(?:\\/.+)?$`), topmostNameInAbsolutePath = regExp.test(absolutePath);
        return topmostNameInAbsolutePath;
      }
      function combinePaths(path, relativePath) {
        let combinedPath = null;
        const pathNames = path.split(/\//), relativePathNames = relativePath.split(/\//);
        let lastPathName, firstRelativePathName = (0, _array.first)(relativePathNames);
        if (firstRelativePathName === ".") {
          relativePathNames.shift();
        }
        firstRelativePathName = (0, _array.first)(relativePathNames);
        lastPathName = (0, _array.last)(pathNames);
        while (firstRelativePathName === ".." && lastPathName !== void 0) {
          relativePathNames.shift();
          pathNames.pop();
          firstRelativePathName = (0, _array.first)(relativePathNames);
          lastPathName = (0, _array.last)(pathNames);
        }
        if (lastPathName !== void 0) {
          const combinedPathNames = [].concat(pathNames).concat(relativePathNames);
          combinedPath = combinedPathNames.join("/");
        }
        return combinedPath;
      }
      function concatenatePaths(path, relativePath, ...remainingArguments) {
        let concatenatedPath;
        path = path.replace(/\/$/, _constants.EMPTY_STRING);
        concatenatedPath = `${path}/${relativePath}`;
        const remainingAArgumentsLength = remainingArguments.length;
        if (remainingAArgumentsLength > 0) {
          const path2 = concatenatedPath, relativePath2 = remainingArguments.shift();
          concatenatedPath = concatenatePaths(path2, relativePath2, ...remainingArguments);
        }
        return concatenatedPath;
      }
      function bottommostNameFromPath(path) {
        let bottommostName = null;
        const matches = path.match(/^.*\/([^\/]+\/?)$/);
        if (matches !== null) {
          const secondMatch = (0, _array.second)(matches);
          bottommostName = secondMatch;
        }
        return bottommostName;
      }
      function topmostDirectoryPathFromPath(path) {
        const matches = path.match(/^(.+)\/[^\/]+\/?$/), secondMatch = (0, _array.second)(matches), topmostDirectoryPath = secondMatch;
        return topmostDirectoryPath;
      }
      function topmostDirectoryNameFromPath(path) {
        let topmostDirectoryName = null;
        const matches = path.match(/^([^\/]+)\/.+$/);
        if (matches !== null) {
          const secondMatch = (0, _array.second)(matches);
          topmostDirectoryName = secondMatch;
        }
        return topmostDirectoryName;
      }
      function pathWithoutBottommostNameFromPath(path) {
        let pathWithoutBottommostName = null;
        const matches = path.match(/^(.*)\/[^\/]+\/?$/);
        if (matches !== null) {
          const secondMatch = (0, _array.second)(matches);
          pathWithoutBottommostName = secondMatch;
        }
        return pathWithoutBottommostName;
      }
      function pathWithoutTopmostDirectoryNameFromPath(path) {
        let pathWithoutTopmostDirectoryName = null;
        const matches = path.match(/^[^\/]+\/(.+)$/);
        if (matches !== null) {
          const secondMatch = (0, _array.second)(matches);
          pathWithoutTopmostDirectoryName = secondMatch;
        }
        return pathWithoutTopmostDirectoryName;
      }
      var _default = {
        isPathName,
        isPathTopmostName,
        isPathRelativePath,
        isPathAbsolutePath,
        isTopmostNameInAbsolutePath,
        combinePaths,
        concatenatePaths,
        bottommostNameFromPath,
        topmostDirectoryPathFromPath,
        topmostDirectoryNameFromPath,
        pathWithoutBottommostNameFromPath,
        pathWithoutTopmostDirectoryNameFromPath
      };
    }
  });

  // node_modules/necessary/lib/utilities/json.js
  var require_json = __commonJS({
    "node_modules/necessary/lib/utilities/json.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get default() {
          return _default;
        },
        get isArray() {
          return isArray;
        },
        get isBoolean() {
          return isBoolean;
        },
        get isNull() {
          return isNull;
        },
        get isNumber() {
          return isNumber;
        },
        get isObject() {
          return isObject;
        },
        get isPrimitive() {
          return isPrimitive;
        },
        get isString() {
          return isString;
        },
        get typeOf() {
          return typeOf;
        }
      });
      var _constants = require_constants2();
      var _jsonTypes = require_jsonTypes();
      function typeOf(json) {
        let type;
        const array = isArray(json), object = isObject(json), primitive = isPrimitive(json);
        if (false) {
        } else if (array) {
          type = _jsonTypes.ARRAY_JSON_TYPE;
        } else if (object) {
          type = _jsonTypes.OBJECT_JSON_TYPE;
        } else if (primitive) {
          type = _jsonTypes.PRIMITIVE_JSON_TYPE;
        }
        return type;
      }
      function isNull(json) {
        const _null = json === null;
        return _null;
      }
      function isArray(json) {
        const array = Array.isArray(json);
        return array;
      }
      function isObject(json) {
        const object = Object.prototype.toString.call(json) === _constants.OBJECT_OBJECT;
        return object;
      }
      function isString(json) {
        const string = typeof json === _jsonTypes.STRING_JSON_TYPE;
        return string;
      }
      function isNumber(json) {
        const number = typeof json === _jsonTypes.NUMBER_JSON_TYPE;
        return number;
      }
      function isBoolean(json) {
        const boolean = typeof json === _jsonTypes.BOOLEAN_JSON_TYPE;
        return boolean;
      }
      function isPrimitive(json) {
        const _null = isNull(json), string = isString(json), number = isNumber(json), boolean = isBoolean(json), primitive = _null || string || number || boolean;
        return primitive;
      }
      var _default = {
        typeOf,
        isNull,
        isArray,
        isObject,
        isString,
        isNumber,
        isBoolean,
        isPrimitive
      };
    }
  });

  // node_modules/necessary/lib/utilities/http.js
  var require_http = __commonJS({
    "node_modules/necessary/lib/utilities/http.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get default() {
          return _default;
        },
        get hostnameFromHost() {
          return hostnameFromHost;
        },
        get overwrite() {
          return overwrite;
        },
        get portFromHost() {
          return portFromHost;
        },
        get queryStringFromQuery() {
          return queryStringFromQuery;
        },
        get secureFromHost() {
          return secureFromHost;
        },
        get underwrite() {
          return underwrite;
        },
        get urlFromHostURIAndQuery() {
          return urlFromHostURIAndQuery;
        }
      });
      var _array = require_array();
      var _constants = require_constants2();
      var _characters = require_characters();
      function overwrite(headers, name, value) {
        const lowerCaseName = name.toLowerCase(), existingNames = Object.getOwnPropertyNames(headers), existingName = existingNames.find((existingName2) => {
          const existingLowerCaseName = existingName2.toLowerCase();
          if (existingLowerCaseName === lowerCaseName) {
            return true;
          }
        }) || null;
        if (existingName !== null) {
          headers[existingName] = value;
        }
      }
      function underwrite(headers, name, value) {
        const lowerCaseName = name.toLowerCase(), existingNames = Object.getOwnPropertyNames(headers), existingName = existingNames.find((existingName2) => {
          const existingLowerCaseName = existingName2.toLowerCase();
          if (existingLowerCaseName === lowerCaseName) {
            return true;
          }
        }) || null;
        if (existingName === null) {
          headers[name] = value;
        }
      }
      function portFromHost(host) {
        let port;
        const matches = host.match(/^https?:\/\/([^\/]+)/), secondMatch = (0, _array.second)(matches), index = secondMatch.indexOf(_characters.COLON_CHARACTER);
        if (index === -1) {
          const secure = secureFromHost(host);
          port = secure ? 443 : 80;
        } else {
          const start = index + 1, portString = secondMatch.substring(start);
          port = Number(portString);
        }
        return port;
      }
      function secureFromHost(host) {
        const secure = /^https:\/\//.test(host);
        return secure;
      }
      function hostnameFromHost(host) {
        const matches = host.match(/^https?:\/\/([^:\/]+)/), secondMatch = (0, _array.second)(matches), hostname = secondMatch;
        return hostname;
      }
      function queryStringFromQuery(query) {
        const names = Object.keys(query), namesLength = names.length, lastIndex = namesLength - 1, queryString = names.reduce((queryString2, name, index) => {
          const value = query[name], encodedName = encodeURIComponent(name), encodedValue = encodeURIComponent(value), ampersandOrNothing = index !== lastIndex ? _characters.AMPERSAND_CHARACTER : _constants.EMPTY_STRING;
          queryString2 += `${encodedName}=${encodedValue}${ampersandOrNothing}`;
          return queryString2;
        }, _constants.EMPTY_STRING);
        return queryString;
      }
      function urlFromHostURIAndQuery(host, uri, query) {
        const queryString = queryStringFromQuery(query), url = queryString === _constants.EMPTY_STRING ? `${host}${uri}` : `${host}${uri}?${queryString}`;
        return url;
      }
      var _default = {
        overwrite,
        underwrite,
        portFromHost,
        secureFromHost,
        hostnameFromHost,
        queryStringFromQuery,
        urlFromHostURIAndQuery
      };
    }
  });

  // node_modules/necessary/lib/utilities/string.js
  var require_string = __commonJS({
    "node_modules/necessary/lib/utilities/string.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get default() {
          return _default;
        },
        get indexOf() {
          return indexOf;
        },
        get isStringUpperCase() {
          return isStringUpperCase;
        },
        get strcmp() {
          return strcmp;
        },
        get strlen() {
          return strlen;
        },
        get substring() {
          return substring;
        }
      });
      function strlen(string) {
        let length = 0;
        for (const _ of string) {
          length++;
        }
        return length;
      }
      function strcmp(stringA, stringB) {
        let difference = 0;
        let naiveIndexA = 0, naiveIndexB = 0;
        const stringANaiveLength = stringA.length, stringBNaiveLength = stringB.length;
        while (naiveIndexA < stringANaiveLength || naiveIndexB < stringBNaiveLength) {
          const codePointA = naiveIndexA < stringANaiveLength ? stringA.codePointAt(naiveIndexA) : 0, codePointB = naiveIndexB < stringBNaiveLength ? stringB.codePointAt(naiveIndexB) : 0;
          difference = codePointA - codePointB;
          if (difference !== 0) {
            break;
          }
          naiveIndexA += codePointA > 65535 ? 2 : 1;
          naiveIndexB += codePointB > 65535 ? 2 : 1;
        }
        return difference;
      }
      function indexOf(string, searchString) {
        let index = -1;
        const searchStringLength = searchString.length;
        if (searchStringLength > 0) {
          const outerNaiveIndex = string.indexOf(searchString);
          if (outerNaiveIndex > -1) {
            index = 0;
            let innerNaiveIndex = 0;
            while (innerNaiveIndex < outerNaiveIndex) {
              const charCode = string.charCodeAt(innerNaiveIndex);
              innerNaiveIndex += charCode >= 55296 && charCode <= 56319 ? 2 : 1;
              index++;
            }
          }
        }
        return index;
      }
      function substring(string, start, end = Infinity) {
        const stringNaiveLength = string.length;
        let index = 0, naiveIndex = 0, naiveStart = stringNaiveLength, naiveEnd = stringNaiveLength;
        while (naiveIndex < stringNaiveLength) {
          if (index === start) {
            naiveStart = naiveIndex;
          }
          if (index === end) {
            naiveEnd = naiveIndex;
            break;
          }
          const charCode = string.charCodeAt(naiveIndex);
          naiveIndex += charCode >= 55296 && charCode <= 56319 ? 2 : 1;
          index++;
        }
        if (index === start) {
          naiveStart = naiveIndex;
        }
        if (index === end) {
          naiveEnd = naiveIndex;
        }
        const substring1 = string.substring(naiveStart, naiveEnd);
        return substring1;
      }
      function isStringUpperCase(string) {
        const upperCaseString = string.toUpperCase(), stringUpperCase = string === upperCaseString;
        return stringUpperCase;
      }
      var _default = {
        strcmp,
        strlen,
        indexOf,
        substring,
        isStringUpperCase
      };
    }
  });

  // node_modules/necessary/lib/utilities/version.js
  var require_version = __commonJS({
    "node_modules/necessary/lib/utilities/version.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get default() {
          return _default;
        },
        get migrate() {
          return migrate;
        }
      });
      function migrate(json, migrationMap, latestVersion) {
        let { version } = json;
        while (version !== latestVersion) {
          const migrateFunction = migrationMap[version];
          json = migrateFunction(json);
          ({ version } = json);
        }
        return json;
      }
      var _default = {
        migrate
      };
    }
  });

  // node_modules/necessary/lib/utilities/asynchronous.js
  var require_asynchronous = __commonJS({
    "node_modules/necessary/lib/utilities/asynchronous.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get backwardsForEach() {
          return backwardsForEach;
        },
        get default() {
          return _default;
        },
        get eventually() {
          return eventually;
        },
        get forEach() {
          return forEach;
        },
        get forwardsForEach() {
          return forwardsForEach;
        },
        get repeatedly() {
          return repeatedly;
        },
        get sequence() {
          return sequence;
        },
        get whilst() {
          return whilst;
        }
      });
      function whilst(operation, done, context) {
        function next(index2) {
          operation(() => {
            next(index2 + 1);
          }, done, context, index2);
        }
        const index = 0;
        next(index);
      }
      function forEach(array, operation, done, context) {
        const length = array.length;
        function next(index2) {
          if (index2 === length) {
            done();
            return;
          }
          const element = array[index2];
          operation(element, () => {
            next(index2 + 1);
          }, done, context, index2);
        }
        const index = 0;
        next(index);
      }
      function sequence(operations, done, context) {
        const length = operations.length;
        function next(index2) {
          if (index2 === length) {
            done();
            return;
          }
          const operation = operations[index2];
          operation(() => {
            next(index2 + 1);
          }, done, context, index2);
        }
        const index = 0;
        next(index);
      }
      function eventually(operations, done, context) {
        const length = operations.length;
        if (length === 0) {
          done();
          return;
        }
        let count = 0;
        function next() {
          count++;
          const terminate = count === length;
          if (terminate) {
            done();
          }
        }
        operations.forEach((operation, index) => {
          operation(next, done, context, index);
        });
      }
      function repeatedly(operation, length, done, context) {
        if (length === 0) {
          done();
          return;
        }
        let count = 0;
        function next() {
          count++;
          const terminate = count === length;
          if (terminate) {
            done();
          }
        }
        for (let index = 0; index < length; index++) {
          operation(next, done, context, index);
        }
      }
      function forwardsForEach(array, operation, done, context) {
        const length = array.length;
        function next(index2) {
          if (index2 === length) {
            done();
            return;
          }
          const element = array[index2];
          operation(element, () => {
            next(index2 + 1);
          }, done, context, index2);
        }
        const index = 0;
        next(index);
      }
      function backwardsForEach(array, operation, done, context) {
        const length = array.length;
        function next(index2) {
          if (index2 === -1) {
            done();
            return;
          }
          const element = array[index2];
          operation(element, () => {
            next(index2 - 1);
          }, done, context, index2);
        }
        const index = length - 1;
        next(index);
      }
      var _default = {
        whilst,
        forEach,
        sequence,
        eventually,
        repeatedly,
        forwardsForEach,
        backwardsForEach
      };
    }
  });

  // node_modules/necessary/lib/utilities/ajax.js
  var require_ajax = __commonJS({
    "node_modules/necessary/lib/utilities/ajax.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get default() {
          return _default;
        },
        get get() {
          return get;
        },
        get post() {
          return post;
        },
        get request() {
          return request;
        }
      });
      var _constants = require_constants2();
      var _methods = require_methods();
      var _contentTypes = require_contentTypes();
      var _headers = require_headers();
      var _http = require_http();
      function get(host, uri, query, headers, responseType, callback) {
        if (typeof headers === _constants.FUNCTION) {
          callback = headers;
          responseType = null;
          headers = {};
        }
        if (typeof responseType === _constants.FUNCTION) {
          callback = responseType;
          if (typeof headers === _constants.STRING) {
            responseType = headers;
            headers = {};
          } else {
            responseType = null;
          }
        }
        const method = _methods.GET_METHOD, accept = _contentTypes.APPLICATION_JSON_CONTENT_TYPE, content = null;
        underwriteAcceptHeader(headers, accept);
        request(host, uri, query, method, content, headers, responseType, callback);
      }
      function post(host, uri, query, content, headers, responseType, callback) {
        if (typeof headers === _constants.FUNCTION) {
          callback = headers;
          responseType = null;
          headers = {};
        }
        if (typeof responseType === _constants.FUNCTION) {
          callback = responseType;
          if (typeof headers === _constants.STRING) {
            responseType = headers;
            headers = {};
          } else {
            responseType = null;
          }
        }
        const method = _methods.POST_METHOD, accept = _contentTypes.APPLICATION_JSON_CONTENT_TYPE, contentType = _contentTypes.APPLICATION_JSON_CONTENT_TYPE;
        underwriteAcceptHeader(headers, accept);
        underwriteContentTypeHeader(headers, contentType);
        request(host, uri, query, method, content, headers, responseType, callback);
      }
      function request(host, uri, query, method, content, headers, responseType, callback) {
        const url = (0, _http.urlFromHostURIAndQuery)(host, uri, query), accept = headers[_headers.ACCEPT_HEADER] || null, contentType = headers[_headers.CONTENT_TYPE_HEADER] || null, xmlHttpRequest = new XMLHttpRequest();
        if (contentType === _contentTypes.APPLICATION_JSON_CONTENT_TYPE) {
          const json = content, jsonString = JSON.stringify(json);
          content = jsonString;
        }
        if (responseType !== null) {
          Object.assign(xmlHttpRequest, {
            responseType
          });
        }
        xmlHttpRequest.onreadystatechange = () => {
          const { readyState, status, response } = xmlHttpRequest, statusCode = status;
          if (readyState == 4) {
            let content2 = response;
            if (accept === _contentTypes.APPLICATION_JSON_CONTENT_TYPE) {
              try {
                const jsonString = content2, json = JSON.parse(jsonString);
                content2 = json;
              } catch (error) {
                content2 = null;
              }
            }
            callback(content2, statusCode);
          }
        };
        xmlHttpRequest.open(method, url);
        if (accept !== null) {
          xmlHttpRequest.setRequestHeader(_headers.ACCEPT_HEADER, accept);
        }
        if (contentType !== null) {
          xmlHttpRequest.setRequestHeader(_headers.CONTENT_TYPE_HEADER, contentType);
        }
        content !== null ? xmlHttpRequest.send(content) : xmlHttpRequest.send();
      }
      var _default = {
        get,
        post,
        request
      };
      function underwriteAcceptHeader(headers, accept) {
        const name = _headers.ACCEPT_HEADER, value = accept;
        (0, _http.underwrite)(headers, name, value);
      }
      function underwriteContentTypeHeader(headers, contentTYpe) {
        const name = _headers.CONTENT_TYPE_HEADER, value = contentTYpe;
        (0, _http.underwrite)(headers, name, value);
      }
    }
  });

  // node_modules/necessary/lib/browser.js
  var require_browser = __commonJS({
    "node_modules/necessary/lib/browser.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get ajaxUtilities() {
          return _ajax.default;
        },
        get arrayUtilities() {
          return _array.default;
        },
        get asynchronousUtilities() {
          return _asynchronous.default;
        },
        get characters() {
          return _characters.default;
        },
        get contentTypes() {
          return _contentTypes.default;
        },
        get encodings() {
          return _encodings.default;
        },
        get headers() {
          return _headers.default;
        },
        get httpUtilities() {
          return _http.default;
        },
        get jsonTypes() {
          return _jsonTypes.default;
        },
        get jsonUtilities() {
          return _json.default;
        },
        get keyCodes() {
          return _keyCodes.default;
        },
        get levels() {
          return _levels.default;
        },
        get methods() {
          return _methods.default;
        },
        get pathUtilities() {
          return _path.default;
        },
        get statusCodes() {
          return _statusCodes.default;
        },
        get statusMessages() {
          return _statusMessages.default;
        },
        get stringUtilities() {
          return _string.default;
        },
        get versionUtilities() {
          return _version.default;
        }
      });
      var _levels = /* @__PURE__ */ _interop_require_default(require_levels());
      var _methods = /* @__PURE__ */ _interop_require_default(require_methods());
      var _headers = /* @__PURE__ */ _interop_require_default(require_headers());
      var _keyCodes = /* @__PURE__ */ _interop_require_default(require_keyCodes());
      var _encodings = /* @__PURE__ */ _interop_require_default(require_encodings());
      var _jsonTypes = /* @__PURE__ */ _interop_require_default(require_jsonTypes());
      var _characters = /* @__PURE__ */ _interop_require_default(require_characters());
      var _statusCodes = /* @__PURE__ */ _interop_require_default(require_statusCodes());
      var _contentTypes = /* @__PURE__ */ _interop_require_default(require_contentTypes());
      var _statusMessages = /* @__PURE__ */ _interop_require_default(require_statusMessages());
      var _path = /* @__PURE__ */ _interop_require_default(require_path());
      var _json = /* @__PURE__ */ _interop_require_default(require_json());
      var _http = /* @__PURE__ */ _interop_require_default(require_http());
      var _array = /* @__PURE__ */ _interop_require_default(require_array());
      var _string = /* @__PURE__ */ _interop_require_default(require_string());
      var _version = /* @__PURE__ */ _interop_require_default(require_version());
      var _asynchronous = /* @__PURE__ */ _interop_require_default(require_asynchronous());
      var _ajax = /* @__PURE__ */ _interop_require_default(require_ajax());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
    }
  });

  // lib/utilities/array.js
  var require_array2 = __commonJS({
    "lib/utilities/array.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get add() {
          return add;
        },
        get first() {
          return first;
        },
        get flatten() {
          return flatten;
        },
        get fourth() {
          return fourth;
        },
        get guarantee() {
          return guarantee;
        },
        get permute() {
          return permute;
        },
        get push() {
          return push;
        },
        get second() {
          return second;
        },
        get separate() {
          return separate;
        },
        get third() {
          return third;
        }
      });
      var _necessary = require_browser();
      var { first, second, third, fourth, push, separate } = _necessary.arrayUtilities;
      function add(arrayA, arrayB) {
        const length = arrayB.length;
        for (let index = 0; index < length; index++) {
          const elementB = arrayB[index];
          arrayA.push(elementB);
        }
      }
      function permute(array, places) {
        const length = array.length, cut = length - places, leadingElements = array.slice(0, cut), trailingElements = array.slice(cut);
        array = [
          ...trailingElements,
          ...leadingElements
        ];
        return array;
      }
      function flatten(arrays) {
        return arrays.reduce((elements, array) => {
          elements = elements.concat(array);
          return elements;
        }, []);
      }
      function guarantee(arrayOrElement) {
        arrayOrElement = arrayOrElement || [];
        return Array.isArray(arrayOrElement) ? arrayOrElement : [
          arrayOrElement
        ];
      }
    }
  });

  // lib/element.js
  var require_element = __commonJS({
    "lib/element.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Element;
        }
      });
      var _constants = require_constants();
      var _array = require_array2();
      var Element = class {
        getProperties() {
          return this.properties;
        }
        getChildElements() {
          return this.childElements;
        }
        setProperties(properties) {
          this.properties = properties;
        }
        setChildElements(childElements) {
          this.childElements = childElements;
        }
        static fromProperties(Class, properties, ...remainingArguments) {
          const element = new Class(...remainingArguments), childElements = typeof element.childElements === _constants.FUNCTION ? (0, _array.guarantee)(element.childElements(properties)) : properties.childElements || [];
          element.setProperties(properties);
          element.setChildElements(childElements);
          return element;
        }
      };
    }
  });

  // lib/maths/vector.js
  var require_vector = __commonJS({
    "lib/maths/vector.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get add2() {
          return add2;
        },
        get add3() {
          return add3;
        },
        get add4() {
          return add4;
        },
        get cross3() {
          return cross3;
        },
        get default() {
          return _default;
        },
        get divide2() {
          return divide2;
        },
        get divide3() {
          return divide3;
        },
        get divide4() {
          return divide4;
        },
        get dot2() {
          return dot2;
        },
        get dot3() {
          return dot3;
        },
        get dot4() {
          return dot4;
        },
        get length2() {
          return length2;
        },
        get length3() {
          return length3;
        },
        get length4() {
          return length4;
        },
        get mean2() {
          return mean2;
        },
        get mean3() {
          return mean3;
        },
        get mean4() {
          return mean4;
        },
        get multiply2() {
          return multiply2;
        },
        get multiply3() {
          return multiply3;
        },
        get multiply4() {
          return multiply4;
        },
        get normalise2() {
          return normalise2;
        },
        get normalise3() {
          return normalise3;
        },
        get normalise4() {
          return normalise4;
        },
        get reflect2() {
          return reflect2;
        },
        get reflect3() {
          return reflect3;
        },
        get reflect4() {
          return reflect4;
        },
        get scale2() {
          return scale2;
        },
        get scale3() {
          return scale3;
        },
        get scale4() {
          return scale4;
        },
        get subtract2() {
          return subtract2;
        },
        get subtract3() {
          return subtract3;
        },
        get subtract4() {
          return subtract4;
        },
        get sum2() {
          return sum2;
        },
        get sum3() {
          return sum3;
        },
        get sum4() {
          return sum4;
        },
        get transform2() {
          return transform2;
        },
        get transform3() {
          return transform3;
        },
        get transform4() {
          return transform4;
        },
        get truncate4() {
          return truncate4;
        },
        get zero2() {
          return zero2;
        },
        get zero3() {
          return zero3;
        },
        get zero4() {
          return zero4;
        }
      });
      function zero2() {
        return [
          0,
          0
        ];
      }
      function zero3() {
        return [
          0,
          0,
          0
        ];
      }
      function zero4() {
        return [
          0,
          0,
          0,
          0
        ];
      }
      function length2(vector) {
        const [x, y] = vector;
        return Math.sqrt(x * x + y * y);
      }
      function length3(vector) {
        const [x, y, z] = vector;
        return Math.sqrt(x * x + y * y + z * z);
      }
      function length4(vector) {
        const [x, y, z, w] = vector;
        return Math.sqrt(x * x + y * y + z * z + w * w);
      }
      function dot2(vectorA, vectorB) {
        const [a0, a1] = vectorA, [b0, b1] = vectorB;
        return a0 * b0 + a1 * b1;
      }
      function dot3(vectorA, vectorB) {
        const [a0, a1, a2] = vectorA, [b0, b1, b2] = vectorB;
        return a0 * b0 + a1 * b1 + a2 * b2;
      }
      function dot4(vectorA, vectorB) {
        const [a0, a1, a2, a3] = vectorA, [b0, b1, b2, b3] = vectorB;
        return a0 * b0 + a1 * b1 + a2 * b2 + a3 * b3;
      }
      function cross3(vectorA, vectorB) {
        const [a0, a1, a2] = vectorA, [b0, b1, b2] = vectorB;
        return [
          a1 * b2 - a2 * b1,
          a2 * b0 - a0 * b2,
          a0 * b1 - a1 * b0
        ];
      }
      function normalise2(vector) {
        const [x, y] = vector, length = Math.sqrt(x * x + y * y);
        return [
          x / length,
          y / length
        ];
      }
      function normalise3(vector) {
        const [x, y, z] = vector, length = Math.sqrt(x * x + y * y + z * z);
        return [
          x / length,
          y / length,
          z / length
        ];
      }
      function normalise4(vector) {
        const [x, y, z, w] = vector, length = Math.sqrt(x * x + y * y + z * z + w * w);
        return [
          x / length,
          y / length,
          z / length,
          w / length
        ];
      }
      function reflect2(vector) {
        const [x, y] = vector;
        return [
          -x,
          -y
        ];
      }
      function reflect3(vector) {
        const [x, y, z] = vector;
        return [
          -x,
          -y,
          -z
        ];
      }
      function reflect4(vector) {
        const [x, y, z, w] = vector;
        return [
          -x,
          -y,
          -z,
          -w
        ];
      }
      function truncate4(vector) {
        const [x, y, z] = vector;
        return [
          x,
          y,
          z
        ];
      }
      function add2(vectorA, vectorB) {
        const [a0, a1] = vectorA, [b0, b1] = vectorB;
        return [
          a0 + b0,
          a1 + b1
        ];
      }
      function add3(vectorA, vectorB) {
        const [a0, a1, a2] = vectorA, [b0, b1, b2] = vectorB;
        return [
          a0 + b0,
          a1 + b1,
          a2 + b2
        ];
      }
      function add4(vectorA, vectorB) {
        const [a0, a1, a2, a3] = vectorA, [b0, b1, b2, b3] = vectorB;
        return [
          a0 + b0,
          a1 + b1,
          a2 + b2,
          a3 + b3
        ];
      }
      function subtract2(vectorA, vectorB) {
        const [a0, a1] = vectorA, [b0, b1] = vectorB;
        return [
          a0 - b0,
          a1 - b1
        ];
      }
      function subtract3(vectorA, vectorB) {
        const [a0, a1, a2] = vectorA, [b0, b1, b2] = vectorB;
        return [
          a0 - b0,
          a1 - b1,
          a2 - b2
        ];
      }
      function subtract4(vectorA, vectorB) {
        const [a0, a1, a2, a3] = vectorA, [b0, b1, b2, b3] = vectorB;
        return [
          a0 - b0,
          a1 - b1,
          a2 - b2,
          a3 - b3
        ];
      }
      function multiply2(vectorA, vectorB) {
        const [x0, y0] = vectorA, [x1, y1] = vectorB;
        return [
          x0 * x1,
          y0 * y1
        ];
      }
      function multiply3(vectorA, vectorB) {
        const [x0, y0, z0] = vectorA, [x1, y1, z1] = vectorB;
        return [
          x0 * x1,
          y0 * y1,
          z0 * z1
        ];
      }
      function multiply4(vectorA, vectorB) {
        const [x0, y0, z0, w0] = vectorA, [x1, y1, z1, w1] = vectorB;
        return [
          x0 * x1,
          y0 * y1,
          z0 * z1,
          w0 * w1
        ];
      }
      function divide2(vector, divisor) {
        const [x, y] = vector;
        return [
          x / divisor,
          y / divisor
        ];
      }
      function divide3(vector, divisor) {
        const [x, y, z] = vector;
        return [
          x / divisor,
          y / divisor,
          z / divisor
        ];
      }
      function divide4(vector, divisor) {
        const [x, y, z, w] = vector;
        return [
          x / divisor,
          y / divisor,
          z / divisor,
          w / divisor
        ];
      }
      function scale2(vector, scalar) {
        const [x, y] = vector;
        return [
          x * scalar,
          y * scalar
        ];
      }
      function scale3(vector, scalar) {
        const [x, y, z] = vector;
        return [
          x * scalar,
          y * scalar,
          z * scalar
        ];
      }
      function scale4(vector, scalar) {
        const [x, y, z, w] = vector;
        return [
          x * scalar,
          y * scalar,
          z * scalar,
          w * scalar
        ];
      }
      function transform2(vector, matrix) {
        const [x, y] = vector, [m0, m1, m2, m3] = matrix;
        return [
          m0 * x + m2 * y,
          m1 * x + m3 * y
        ];
      }
      function transform3(vector, matrix) {
        const [x, y, z] = vector, [m0, m1, m2, m3, m4, m5, m6, m7, m8] = matrix;
        return [
          m0 * x + m3 * y + m6 * z,
          m1 * x + m4 * y + m7 * z,
          m2 * x + m5 * y + m8 * z
        ];
      }
      function transform4(vector, matrix) {
        const [x, y, z, w] = vector, [m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14, m15] = matrix;
        return [
          m0 * x + m4 * y + m8 * z + m12 * w,
          m1 * x + m5 * y + m9 * z + m13 * w,
          m2 * x + m6 * y + m10 * z + m14 * w,
          m3 * x + m7 * y + m11 * z + m15 * w
        ];
      }
      function sum2(...vectors) {
        const zero = zero2(), sum = vectors.reduce((sum5, vector) => {
          sum5 = add2(sum5, vector);
          return sum5;
        }, zero);
        return sum;
      }
      function sum3(...vectors) {
        const zero = zero3(), sum = vectors.reduce((sum5, vector) => {
          sum5 = add3(sum5, vector);
          return sum5;
        }, zero);
        return sum;
      }
      function sum4(...vectors) {
        const zero = zero4(), sum = vectors.reduce((sum5, vector) => {
          sum5 = add4(sum5, vector);
          return sum5;
        }, zero);
        return sum;
      }
      function mean2(...vectors) {
        const length = vectors.length, sum = sum2(...vectors), mean = divide2(sum, length);
        return mean;
      }
      function mean3(...vectors) {
        const length = vectors.length, sum = sum3(...vectors), mean = divide3(sum, length);
        return mean;
      }
      function mean4(...vectors) {
        const length = vectors.length, sum = sum4(...vectors), mean = divide4(sum, length);
        return mean;
      }
      var _default = {
        zero2,
        zero3,
        zero4,
        length2,
        length3,
        length4,
        dot2,
        dot3,
        dot4,
        cross3,
        normalise2,
        normalise3,
        normalise4,
        reflect2,
        reflect3,
        reflect4,
        truncate4,
        add2,
        add3,
        add4,
        subtract2,
        subtract3,
        subtract4,
        multiply2,
        multiply3,
        multiply4,
        divide2,
        divide3,
        divide4,
        scale2,
        scale3,
        scale4,
        transform2,
        transform3,
        transform4,
        sum2,
        sum3,
        sum4,
        mean2,
        mean3,
        mean4
      };
    }
  });

  // lib/primitive/edge.js
  var require_edge = __commonJS({
    "lib/primitive/edge.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Edge;
        }
      });
      var _vector = require_vector();
      var Edge = class _Edge {
        constructor(position, extent) {
          this.position = position;
          this.extent = extent;
        }
        getPosition() {
          return this.position;
        }
        getExtent() {
          return this.extent;
        }
        clone() {
          const position = this.position.slice(), extent = this.extent.slice(), edge = new _Edge(position, extent);
          return edge;
        }
        static fromStartVertexAndEndVertex(Class, startVertex, endVertex) {
          if (endVertex === void 0) {
            endVertex = startVertex;
            startVertex = Class;
            Class = _Edge;
          }
          const startPosition = startVertex.getPosition(), endPosition = endVertex.getPosition(), position = startPosition.slice(), extent = (0, _vector.subtract3)(endPosition, startPosition), edge = new Class(position, extent);
          return edge;
        }
      };
    }
  });

  // lib/utilities/midPoint.js
  var require_midPoint = __commonJS({
    "lib/utilities/midPoint.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get calculateMidPointPosition() {
          return calculateMidPointPosition;
        },
        get isMidPointPositionToOneSideOfMaskingEdges() {
          return isMidPointPositionToOneSideOfMaskingEdges;
        },
        get projectMidPointPositionOntoXYPlane() {
          return projectMidPointPositionOntoXYPlane;
        }
      });
      var _vector = require_vector();
      function calculateMidPointPosition(vertices) {
        const midPointPosition = vertices.reduce((midPointPosition2, vertex) => {
          const vertexPosition = vertex.getPosition(), scaledVertexPosition = (0, _vector.scale3)(vertexPosition, 1 / 3);
          midPointPosition2 = (0, _vector.add3)(midPointPosition2, scaledVertexPosition);
          return midPointPosition2;
        }, [
          0,
          0,
          0
        ]);
        return midPointPosition;
      }
      function projectMidPointPositionOntoXYPlane(midPointPosition) {
        midPointPosition = [
          ...midPointPosition.slice(0, 2),
          0
        ];
        return midPointPosition;
      }
      function isMidPointPositionToOneSideOfMaskingEdges(midPointPosition, maskingEdges) {
        const midPointPositionToTheLeftOfMaskingEdges = isMidPointPositionToTheLeftOfMaskingEdges(midPointPosition, maskingEdges), midPointPositionToTheRightOfMaskingEdges = isMidPointPositionToTheRightOfMaskingEdges(midPointPosition, maskingEdges), midPointPositionToOneSideOfMaskingEdges = midPointPositionToTheLeftOfMaskingEdges || midPointPositionToTheRightOfMaskingEdges;
        return midPointPositionToOneSideOfMaskingEdges;
      }
      function isMidPointPositionToTheLeftOfMaskingEdges(midPointPosition, maskingEdges) {
        const midPointPositionToTheLeftOfMaskingEdges = maskingEdges.reduce((midPointPositionToTheLeftOfMaskingEdges2, maskingEdge) => {
          if (midPointPositionToTheLeftOfMaskingEdges2) {
            const midPointPositionToTheLeftOfMaskingEdge = maskingEdge.isMidPointPositionToTheLeft(midPointPosition);
            midPointPositionToTheLeftOfMaskingEdges2 = midPointPositionToTheLeftOfMaskingEdge;
          }
          return midPointPositionToTheLeftOfMaskingEdges2;
        }, true);
        return midPointPositionToTheLeftOfMaskingEdges;
      }
      function isMidPointPositionToTheRightOfMaskingEdges(midPointPosition, maskingEdges) {
        const midPointPositionToTheRightOfMaskingEdges = maskingEdges.reduce((midPointPositionToTheRightOfMaskingEdges2, maskingEdge) => {
          if (midPointPositionToTheRightOfMaskingEdges2) {
            const midPointPositionToTheRightOfMaskingEdge = maskingEdge.isMidPointPositionToTheRight(midPointPosition);
            midPointPositionToTheRightOfMaskingEdges2 = midPointPositionToTheRightOfMaskingEdge;
          }
          return midPointPositionToTheRightOfMaskingEdges2;
        }, true);
        return midPointPositionToTheRightOfMaskingEdges;
      }
    }
  });

  // lib/primitive/edge/masking.js
  var require_masking = __commonJS({
    "lib/primitive/edge/masking.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return MaskingEdge;
        }
      });
      var _edge = /* @__PURE__ */ _interop_require_default(require_edge());
      var _array = require_array2();
      var _vector = require_vector();
      var _midPoint = require_midPoint();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var MaskingEdge = class _MaskingEdge extends _edge.default {
        isMidPointPositionToTheLeft(midPointPosition) {
          midPointPosition = (0, _midPoint.projectMidPointPositionOntoXYPlane)(midPointPosition);
          const extent = this.getExtent(), position = this.getPosition(), midPointRelativePosition = (0, _vector.subtract3)(midPointPosition, position), crossProductComponents = (0, _vector.cross3)(extent, midPointRelativePosition), thirdCrossProductComponent = (0, _array.third)(crossProductComponents), midPointPositionToTheLeft = thirdCrossProductComponent > 0;
          return midPointPositionToTheLeft;
        }
        isMidPointPositionToTheRight(midPointPosition) {
          const midPointPositionToTheLeft = this.isMidPointPositionToTheLeft(midPointPosition), midPointPositionToTheRight = !midPointPositionToTheLeft;
          return midPointPositionToTheRight;
        }
        static fromStartVertexAndEndVertex(startVertex, endVertex) {
          return _edge.default.fromStartVertexAndEndVertex(_MaskingEdge, startVertex, endVertex);
        }
      };
    }
  });

  // lib/defaults.js
  var require_defaults = __commonJS({
    "lib/defaults.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get DEFAULT_BACKGROUND_COLOUR() {
          return DEFAULT_BACKGROUND_COLOUR;
        },
        get DEFAULT_DEPTH() {
          return DEFAULT_DEPTH;
        },
        get DEFAULT_FIELD_OF_VIEW() {
          return DEFAULT_FIELD_OF_VIEW;
        },
        get DEFAULT_INITIAL_ANGLES() {
          return DEFAULT_INITIAL_ANGLES;
        },
        get DEFAULT_INITIAL_DISTANCE() {
          return DEFAULT_INITIAL_DISTANCE;
        },
        get DEFAULT_INITIAL_OFFSETS() {
          return DEFAULT_INITIAL_OFFSETS;
        },
        get DEFAULT_INITIAL_POSITION() {
          return DEFAULT_INITIAL_POSITION;
        },
        get DEFAULT_MARGIN_OF_ERROR() {
          return DEFAULT_MARGIN_OF_ERROR;
        },
        get DEFAULT_MOUSE_SENSITIVITY() {
          return DEFAULT_MOUSE_SENSITIVITY;
        },
        get DEFAULT_MOUSE_WHEEL_SENSITIVITY() {
          return DEFAULT_MOUSE_WHEEL_SENSITIVITY;
        },
        get DEFAULT_PERSIST() {
          return DEFAULT_PERSIST;
        },
        get DEFAULT_Z_FAR() {
          return DEFAULT_Z_FAR;
        },
        get DEFAULT_Z_NEAR() {
          return DEFAULT_Z_NEAR;
        }
      });
      var _vector = require_vector();
      var DEFAULT_DEPTH = 1;
      var DEFAULT_Z_FAR = 1e3;
      var DEFAULT_Z_NEAR = 1;
      var DEFAULT_PERSIST = false;
      var DEFAULT_FIELD_OF_VIEW = 45;
      var DEFAULT_INITIAL_ANGLES = (0, _vector.zero2)();
      var DEFAULT_INITIAL_OFFSETS = (0, _vector.zero3)();
      var DEFAULT_MARGIN_OF_ERROR = 1e-7;
      var DEFAULT_INITIAL_DISTANCE = 5;
      var DEFAULT_INITIAL_POSITION = [
        0,
        0,
        5
      ];
      var DEFAULT_MOUSE_SENSITIVITY = 1;
      var DEFAULT_BACKGROUND_COLOUR = [
        0,
        0,
        0
      ];
      var DEFAULT_MOUSE_WHEEL_SENSITIVITY = 1;
    }
  });

  // lib/utilities/approximate.js
  var require_approximate = __commonJS({
    "lib/utilities/approximate.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get isApproximatelyEqualToOne() {
          return isApproximatelyEqualToOne;
        },
        get isApproximatelyEqualToZero() {
          return isApproximatelyEqualToZero;
        }
      });
      var _defaults = require_defaults();
      function isApproximatelyEqualToOne(value, marginOfError = _defaults.DEFAULT_MARGIN_OF_ERROR) {
        return isApproximatelyEqualTo(value, 1, marginOfError);
      }
      function isApproximatelyEqualToZero(value, marginOfError = _defaults.DEFAULT_MARGIN_OF_ERROR) {
        return isApproximatelyEqualTo(value, 0, marginOfError);
      }
      function isApproximatelyEqualTo(valueA, valueB, marginOfError = _defaults.DEFAULT_MARGIN_OF_ERROR) {
        const difference = valueA - valueB, absoluteDifference = Math.abs(difference), approximatelyEqual = absoluteDifference < marginOfError;
        return approximatelyEqual;
      }
    }
  });

  // lib/utilities/angle.js
  var require_angle = __commonJS({
    "lib/utilities/angle.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get calculateHalfAngleCosine() {
          return calculateHalfAngleCosine;
        },
        get calculateHalfAngleSine() {
          return calculateHalfAngleSine;
        }
      });
      function calculateHalfAngleSine(angleCosine) {
        return Math.sqrt((1 - angleCosine) / 2);
      }
      function calculateHalfAngleCosine(angleCosine) {
        return Math.sqrt((1 + angleCosine) / 2);
      }
    }
  });

  // lib/utilities/quaternion.js
  var require_quaternion = __commonJS({
    "lib/utilities/quaternion.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get calculateArbitraryRotationQuaternion() {
          return calculateArbitraryRotationQuaternion;
        },
        get calculateBackwardsRotationQuaternion() {
          return calculateBackwardsRotationQuaternion;
        },
        get calculateForwardsRotationQuaternion() {
          return calculateForwardsRotationQuaternion;
        },
        get calculateInverseRotationQuaternion() {
          return calculateInverseRotationQuaternion;
        },
        get calculateRotationAboutZAxisQuaternion() {
          return calculateRotationAboutZAxisQuaternion;
        },
        get rotateImaginaryQuaternion() {
          return rotateImaginaryQuaternion;
        }
      });
      var _vector = require_vector();
      var _approximate = require_approximate();
      var _array = require_array2();
      var _angle = require_angle();
      function rotateImaginaryQuaternion(imaginaryQuaternion, rotationQuaternion, inverseRotationQuaternion) {
        return hamiltonProduct(hamiltonProduct(rotationQuaternion, imaginaryQuaternion), inverseRotationQuaternion);
      }
      function calculateInverseRotationQuaternion(rotationQuaternion) {
        const rotationQuaternionComponents = rotationQuaternion, firstRotationQuaternionComponent = (0, _array.first)(rotationQuaternionComponents), secondRotationQuaternionComponent = (0, _array.second)(rotationQuaternionComponents), thirdRotationQuaternionComponent = (0, _array.third)(rotationQuaternionComponents), fourthRotationQuaternionComponent = (0, _array.fourth)(rotationQuaternionComponents), inverseRotationQuaternion = [
          firstRotationQuaternionComponent,
          -secondRotationQuaternionComponent,
          -thirdRotationQuaternionComponent,
          -fourthRotationQuaternionComponent
        ];
        return inverseRotationQuaternion;
      }
      function calculateForwardsRotationQuaternion(rotationQuaternion) {
        const forwardsRotationQuaternion = rotationQuaternion;
        return forwardsRotationQuaternion;
      }
      function calculateBackwardsRotationQuaternion(rotationQuaternion) {
        const inverseRotationQuaternion = calculateInverseRotationQuaternion(rotationQuaternion), backwardsRotationQuaternion = inverseRotationQuaternion;
        return backwardsRotationQuaternion;
      }
      function calculateArbitraryRotationQuaternion(normal) {
        const extent = normal.getExtent(), unitNormal = extent, zAxis = [
          0,
          0,
          1
        ], dotProductOfUnitNormalAndZAxis = (0, _vector.dot3)(unitNormal, zAxis), crossProductOfUnitNormalAndZAxis = (0, _vector.cross3)(unitNormal, zAxis), angleOfRotationCosine = dotProductOfUnitNormalAndZAxis, angleOfRotationCosineAbsoluteValue = Math.abs(angleOfRotationCosine), angleOfRotationCosineAbsoluteValueApproximatelyEqualToOne = (0, _approximate.isApproximatelyEqualToOne)(angleOfRotationCosineAbsoluteValue), axisOfRotation = angleOfRotationCosineAbsoluteValueApproximatelyEqualToOne ? [
          1,
          0,
          0
        ] : crossProductOfUnitNormalAndZAxis, unitAxisOfRotation = (0, _vector.normalise3)(axisOfRotation), halfAngleOfRotationCosine = (0, _angle.calculateHalfAngleCosine)(angleOfRotationCosine), halfAngleOfRotationSine = (0, _angle.calculateHalfAngleSine)(angleOfRotationCosine), unitAxisOfRotationComponents = unitAxisOfRotation, firstAxisOfRotationComponent = (0, _array.first)(unitAxisOfRotationComponents), secondAxisOfRotationComponent = (0, _array.second)(unitAxisOfRotationComponents), thirdAxisOfRotationComponent = (0, _array.third)(unitAxisOfRotationComponents), arbitraryRotationQuaternion = [
          halfAngleOfRotationCosine,
          firstAxisOfRotationComponent * halfAngleOfRotationSine,
          secondAxisOfRotationComponent * halfAngleOfRotationSine,
          thirdAxisOfRotationComponent * halfAngleOfRotationSine
        ];
        return arbitraryRotationQuaternion;
      }
      function calculateRotationAboutZAxisQuaternion(maskingEdge) {
        const maskingEdgeExtent = maskingEdge.getExtent(), unitMaskingEdgeExtent = (0, _vector.normalise3)(maskingEdgeExtent), unitMaskingEdgeExtentComponents = unitMaskingEdgeExtent, firstUnitMaskingEdgeExtentComponent = (0, _array.first)(unitMaskingEdgeExtentComponents), secondUnitMaskingEdgeExtentComponent = (0, _array.second)(unitMaskingEdgeExtentComponents), angleOfRotationSine = firstUnitMaskingEdgeExtentComponent, angleOfRotationCosine = secondUnitMaskingEdgeExtentComponent, halfAngleOfRotationCosine = (0, _angle.calculateHalfAngleCosine)(angleOfRotationCosine), halfAngleOfRotationSine = angleOfRotationSine > 0 ? +(0, _angle.calculateHalfAngleSine)(angleOfRotationCosine) : -(0, _angle.calculateHalfAngleSine)(angleOfRotationCosine), rotationAboutZAxisQuaternion = [
          halfAngleOfRotationCosine,
          0,
          0,
          halfAngleOfRotationSine
        ];
        return rotationAboutZAxisQuaternion;
      }
      function hamiltonProduct(quaternionA, quaternionB) {
        const a1 = quaternionA[0], b1 = quaternionA[1], c1 = quaternionA[2], d1 = quaternionA[3], a2 = quaternionB[0], b2 = quaternionB[1], c2 = quaternionB[2], d2 = quaternionB[3], a = a1 * a2 - b1 * b2 - c1 * c2 - d1 * d2, b = a1 * b2 + b1 * a2 + c1 * d2 - d1 * c2, c = a1 * c2 - b1 * d2 + c1 * a2 + d1 * b2, d = a1 * d2 + b1 * c2 - c1 * b2 + d1 * a2, quaternion = [
          a,
          b,
          c,
          d
        ];
        return quaternion;
      }
    }
  });

  // lib/utilities/rotation.js
  var require_rotation = __commonJS({
    "lib/utilities/rotation.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "rotatePosition", {
        enumerable: true,
        get: function() {
          return rotatePosition;
        }
      });
      var _quaternion = require_quaternion();
      function rotatePosition(position, rotationQuaternion) {
        const imaginaryQuaternion = imaginaryQuaternionFromPosition(position), inverseRotationQuaternion = (0, _quaternion.calculateInverseRotationQuaternion)(rotationQuaternion), rotatedImaginaryQuaternion = (0, _quaternion.rotateImaginaryQuaternion)(imaginaryQuaternion, rotationQuaternion, inverseRotationQuaternion);
        position = positionFromImaginaryQuaternion(rotatedImaginaryQuaternion);
        return position;
      }
      function imaginaryQuaternionFromPosition(position) {
        return [
          0,
          ...position
        ];
      }
      function positionFromImaginaryQuaternion(imaginaryQuaternion) {
        return imaginaryQuaternion.slice(1);
      }
    }
  });

  // lib/utilities/intersection.js
  var require_intersection = __commonJS({
    "lib/utilities/intersection.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get calculateIntermediateVertexPosition() {
          return calculateIntermediateVertexPosition;
        },
        get calculateIntersection() {
          return calculateIntersection;
        },
        get calculateNonNullIntersectionIndex() {
          return calculateNonNullIntersectionIndex;
        },
        get calculateNonNullIntersections() {
          return calculateNonNullIntersections;
        },
        get calculateNullIntersectionIndex() {
          return calculateNullIntersectionIndex;
        }
      });
      var _array = require_array2();
      var _vector = require_vector();
      var _approximate = require_approximate();
      function calculateIntersection(edge, firstPositionComponent) {
        let intersection = null;
        const edgeNonParallel = isEdgeNonParallel(edge);
        if (edgeNonParallel) {
          const edgeIntersection = calculateEdgeIntersection(edge, firstPositionComponent), edgeIntersectionNonTrivial = edgeIntersection > 0 && edgeIntersection < 1;
          if (edgeIntersectionNonTrivial) {
            intersection = edgeIntersection;
          }
        }
        return intersection;
      }
      function calculateNonNullIntersections(intersections) {
        const nonNullIntersections = intersections.reduce((nonNullIntersections2, intersection) => {
          if (intersection !== null) {
            const nonNullIntersection = intersection;
            nonNullIntersections2.push(nonNullIntersection);
          }
          return nonNullIntersections2;
        }, []);
        return nonNullIntersections;
      }
      function calculateNullIntersectionIndex(intersections) {
        const nullIntersectionIndex = intersections.reduce((nullIntersectionIndex2, intersection, index) => {
          if (nullIntersectionIndex2 === null) {
            if (intersection === null) {
              nullIntersectionIndex2 = index;
            }
          }
          return nullIntersectionIndex2;
        }, null);
        return nullIntersectionIndex;
      }
      function calculateNonNullIntersectionIndex(intersections) {
        const nullIntersectionIndex = intersections.reduce((nullIntersectionIndex2, intersection, index) => {
          if (nullIntersectionIndex2 === null) {
            if (intersection !== null) {
              nullIntersectionIndex2 = index;
            }
          }
          return nullIntersectionIndex2;
        }, null);
        return nullIntersectionIndex;
      }
      function calculateIntermediateVertexPosition(startVertexPosition, endVertexPosition, intersection) {
        const extent = (0, _vector.subtract3)(endVertexPosition, startVertexPosition), offset = (0, _vector.scale3)(extent, intersection), intermediateVertexPosition = (0, _vector.add3)(startVertexPosition, offset);
        return intermediateVertexPosition;
      }
      function isEdgeNonParallel(edge) {
        const edgeExtent = edge.getExtent(), edgeExtentComponents = edgeExtent, firstEdgeExtentComponent = (0, _array.first)(edgeExtentComponents), secondEdgeExtentComponent = (0, _array.second)(edgeExtentComponents), edgeAngleTangent = firstEdgeExtentComponent / secondEdgeExtentComponent, edgeAngleTangentApproximatelyEqualToZero = (0, _approximate.isApproximatelyEqualToZero)(edgeAngleTangent), edgeParallel = edgeAngleTangentApproximatelyEqualToZero, edgeNonParallel = !edgeParallel;
        return edgeNonParallel;
      }
      function calculateEdgeIntersection(edge, firstPositionComponent) {
        const edgeExtent = edge.getExtent(), edgePosition = edge.getPosition(), edgeExtentComponents = edgeExtent, edgePositionComponents = edgePosition, firstEdgeExtentComponent = (0, _array.first)(edgeExtentComponents), firstEdgePositionComponent = (0, _array.first)(edgePositionComponents), edgeIntersection = (firstPositionComponent - firstEdgePositionComponent) / firstEdgeExtentComponent;
        return edgeIntersection;
      }
    }
  });

  // lib/primitive/verticalLine.js
  var require_verticalLine = __commonJS({
    "lib/primitive/verticalLine.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return VerticalLine;
        }
      });
      var _array = require_array2();
      var _rotation = require_rotation();
      var _intersection = require_intersection();
      var _quaternion = require_quaternion();
      var VerticalLine = class _VerticalLine {
        constructor(firstPositionComponent, forwardsRotationQuaternion, backwardsRotationQuaternion) {
          this.firstPositionComponent = firstPositionComponent;
          this.forwardsRotationQuaternion = forwardsRotationQuaternion;
          this.backwardsRotationQuaternion = backwardsRotationQuaternion;
        }
        getFirstPositionComponent() {
          return this.firstPositionComponent;
        }
        getForwardsRotationQuaternion() {
          return this.forwardsRotationQuaternion;
        }
        getBackwardsRotationQuaternion() {
          return this.backwardsRotationQuaternion;
        }
        splitFacet(facet, smallerFacets, marginOfError) {
          const edges = facet.getEdges(), intersections = edges.map((edge) => {
            const intersection = (0, _intersection.calculateIntersection)(edge, this.firstPositionComponent);
            return intersection;
          });
          facet.splitWithIntersections(intersections, smallerFacets, marginOfError);
        }
        splitFacets(facets, marginOfError) {
          const smallerFacets = [];
          facets.forEach((facet) => {
            facet.rotate(this.forwardsRotationQuaternion);
            this.splitFacet(facet, smallerFacets, marginOfError);
          });
          smallerFacets.forEach((smallerFacet) => {
            smallerFacet.rotate(this.backwardsRotationQuaternion);
          });
          return smallerFacets;
        }
        static fromMaskingEdge(maskingEdge) {
          const maskingEdgePosition = maskingEdge.getPosition(), rotationAboutZAxisQuaternion = (0, _quaternion.calculateRotationAboutZAxisQuaternion)(maskingEdge), rotationQuaternion = rotationAboutZAxisQuaternion, forwardsRotationQuaternion = (0, _quaternion.calculateForwardsRotationQuaternion)(rotationQuaternion), backwardsRotationQuaternion = (0, _quaternion.calculateBackwardsRotationQuaternion)(rotationQuaternion), position = (0, _rotation.rotatePosition)(maskingEdgePosition, rotationQuaternion), positionComponents = position, firstPositionComponent = (0, _array.first)(positionComponents), verticalLine = new _VerticalLine(firstPositionComponent, forwardsRotationQuaternion, backwardsRotationQuaternion);
          return verticalLine;
        }
      };
    }
  });

  // lib/utilities/vertices.js
  var require_vertices = __commonJS({
    "lib/utilities/vertices.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get rotateVertices() {
          return rotateVertices;
        },
        get verticesFromCoordinateTuplesAndIndexTuple() {
          return verticesFromCoordinateTuplesAndIndexTuple;
        }
      });
      function rotateVertices(vertices, rotationQuaternion) {
        const rotatedVertices = vertices.map((vertex) => {
          const rotatedVertex = vertex.clone();
          rotatedVertex.rotate(rotationQuaternion);
          return rotatedVertex;
        });
        return rotatedVertices;
      }
      function verticesFromCoordinateTuplesAndIndexTuple(coordinateTuples, indexTuple, Vertex) {
        const indexes = indexTuple, vertices = indexes.map((index) => {
          const coordinateTuple = coordinateTuples[index], vertex = Vertex.fromCoordinateTuple(coordinateTuple);
          return vertex;
        });
        return vertices;
      }
    }
  });

  // lib/primitive/maskingFacet.js
  var require_maskingFacet = __commonJS({
    "lib/primitive/maskingFacet.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return MaskingFacet;
        }
      });
      var _masking = /* @__PURE__ */ _interop_require_default(require_masking());
      var _verticalLine = /* @__PURE__ */ _interop_require_default(require_verticalLine());
      var _array = require_array2();
      var _vertices = require_vertices();
      var _constants = require_constants();
      var _quaternion = require_quaternion();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var MaskingFacet = class _MaskingFacet {
        constructor(maskingEdges, verticalLines, forwardsRotationQuaternion, backwardsRotationQuaternion) {
          this.maskingEdges = maskingEdges;
          this.verticalLines = verticalLines;
          this.forwardsRotationQuaternion = forwardsRotationQuaternion;
          this.backwardsRotationQuaternion = backwardsRotationQuaternion;
        }
        getMaskingEdges() {
          return this.maskingEdges;
        }
        getVerticalLines() {
          return this.verticalLines;
        }
        getForwardsRotationQuaternion() {
          return this.forwardsRotationQuaternion;
        }
        getBackwardsRotationQuaternion() {
          return this.backwardsRotationQuaternion;
        }
        maskFacet(facet, unmaskedFacets, marginOfError) {
          const unmaskedFacet = facet.clone();
          facet.rotate(this.forwardsRotationQuaternion);
          const maskingFacet = this, smallerFacets = this.splitFacet(facet, marginOfError), maskedSmallerFacets = [], unmaskedSmallerFacets = [];
          (0, _array.separate)(smallerFacets, maskedSmallerFacets, unmaskedSmallerFacets, (smallerFacet) => {
            const smallerFacetMasked = smallerFacet.isMasked(maskingFacet);
            return smallerFacetMasked;
          });
          const maskedSmallerFacetsLength = maskedSmallerFacets.length;
          if (maskedSmallerFacetsLength === 0) {
            unmaskedFacets.push(unmaskedFacet);
          } else {
            unmaskedSmallerFacets.forEach((unmaskedSmallerFacet) => {
              unmaskedSmallerFacet.rotate(this.backwardsRotationQuaternion);
            });
            (0, _array.add)(unmaskedFacets, unmaskedSmallerFacets);
          }
        }
        splitFacet(facet, marginOfError) {
          let facets = [
            facet
          ], smallerFacets = facets;
          this.verticalLines.forEach((verticalLine) => {
            smallerFacets = verticalLine.splitFacets(facets, marginOfError);
            facets = smallerFacets;
          });
          return smallerFacets;
        }
        static fromFacet(facet) {
          const facetNormal = facet.getNormal(), facetVertices = facet.getVertices(), normal = facetNormal, arbitraryRotationQuaternion = (0, _quaternion.calculateArbitraryRotationQuaternion)(normal), rotationQuaternion = arbitraryRotationQuaternion, vertices = (0, _vertices.rotateVertices)(facetVertices, rotationQuaternion), maskingEdges = calculateMaskingEdges(vertices), verticalLines = maskingEdges.map((maskingEdge) => {
            const verticalLine = _verticalLine.default.fromMaskingEdge(maskingEdge);
            return verticalLine;
          }), forwardsRotationQuaternion = (0, _quaternion.calculateForwardsRotationQuaternion)(rotationQuaternion), backwardsRotationQuaternion = (0, _quaternion.calculateBackwardsRotationQuaternion)(rotationQuaternion), maskingFacet = new _MaskingFacet(maskingEdges, verticalLines, forwardsRotationQuaternion, backwardsRotationQuaternion);
          return maskingFacet;
        }
      };
      function calculateMaskingEdges(vertices) {
        const maskingEdges = vertices.map((vertex, index) => {
          const startIndex = index, endIndex = (startIndex + 1) % _constants.VERTICES_LENGTH, startVertex = vertices[startIndex], endVertex = vertices[endIndex], maskingEdge = _masking.default.fromStartVertexAndEndVertex(startVertex, endVertex);
          return maskingEdge;
        });
        return maskingEdges;
      }
    }
  });

  // lib/maths/matrix.js
  var require_matrix = __commonJS({
    "lib/maths/matrix.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get default() {
          return _default;
        },
        get determinant2() {
          return determinant2;
        },
        get determinant3() {
          return determinant3;
        },
        get determinant4() {
          return determinant4;
        },
        get identity2() {
          return identity2;
        },
        get identity3() {
          return identity3;
        },
        get identity4() {
          return identity4;
        },
        get invert2() {
          return invert2;
        },
        get invert3() {
          return invert3;
        },
        get invert4() {
          return invert4;
        },
        get multiply2() {
          return multiply2;
        },
        get multiply3() {
          return multiply3;
        },
        get multiply4() {
          return multiply4;
        },
        get perspective4() {
          return perspective4;
        },
        get rotate4() {
          return rotate4;
        },
        get scale4() {
          return scale4;
        },
        get translate4() {
          return translate4;
        },
        get transpose2() {
          return transpose2;
        },
        get transpose3() {
          return transpose3;
        },
        get transpose4() {
          return transpose4;
        }
      });
      var _vector = require_vector();
      function identity2() {
        return [
          1,
          0,
          0,
          1
        ];
      }
      function identity3() {
        return [
          1,
          0,
          0,
          0,
          1,
          0,
          0,
          0,
          1
        ];
      }
      function identity4() {
        return [
          1,
          0,
          0,
          0,
          0,
          1,
          0,
          0,
          0,
          0,
          1,
          0,
          0,
          0,
          0,
          1
        ];
      }
      function multiply2(matrixA, matrixB) {
        const [a0, a1, a2, a3] = matrixA, [b0, b1, b2, b3] = matrixB;
        return [
          a0 * b0 + a2 * b1,
          a1 * b0 + a3 * b1,
          a0 * b2 + a2 * b3,
          a1 * b2 + a3 * b3
        ];
      }
      function multiply3(matrixA, matrixB) {
        const [a0, a1, a2, a3, a4, a5, a6, a7, a8] = matrixA, [b0, b1, b2, b3, b4, b5, b6, b7, b8] = matrixB;
        return [
          a0 * b0 + a3 * b1 + a6 * b2,
          a1 * b0 + a4 * b1 + a7 * b2,
          a2 * b0 + a5 * b1 + a8 * b2,
          a0 * b3 + a3 * b4 + a6 * b5,
          a1 * b3 + a4 * b4 + a7 * b5,
          a2 * b3 + a5 * b4 + a8 * b5,
          a0 * b6 + a3 * b7 + a6 * b8,
          a1 * b6 + a4 * b7 + a7 * b8,
          a2 * b6 + a5 * b7 + a8 * b8
        ];
      }
      function multiply4(matrixA, matrixB) {
        const [a0, a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11, a12, a13, a14, a15] = matrixA, [b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15] = matrixB;
        return [
          a0 * b0 + a4 * b1 + a8 * b2 + a12 * b3,
          a1 * b0 + a5 * b1 + a9 * b2 + a13 * b3,
          a2 * b0 + a6 * b1 + a10 * b2 + a14 * b3,
          a3 * b0 + a7 * b1 + a11 * b2 + a15 * b3,
          a0 * b4 + a4 * b5 + a8 * b6 + a12 * b7,
          a1 * b4 + a5 * b5 + a9 * b6 + a13 * b7,
          a2 * b4 + a6 * b5 + a10 * b6 + a14 * b7,
          a3 * b4 + a7 * b5 + a11 * b6 + a15 * b7,
          a0 * b8 + a4 * b9 + a8 * b10 + a12 * b11,
          a1 * b8 + a5 * b9 + a9 * b10 + a13 * b11,
          a2 * b8 + a6 * b9 + a10 * b10 + a14 * b11,
          a3 * b8 + a7 * b9 + a11 * b10 + a15 * b11,
          a0 * b12 + a4 * b13 + a8 * b14 + a12 * b15,
          a1 * b12 + a5 * b13 + a9 * b14 + a13 * b15,
          a2 * b12 + a6 * b13 + a10 * b14 + a14 * b15,
          a3 * b12 + a7 * b13 + a11 * b14 + a15 * b15
        ];
      }
      function determinant2(matrix) {
        const [m0, m1, m2, m3] = matrix;
        return m0 * m3 - m2 * m1;
      }
      function determinant3(matrix) {
        const [m0, m1, m2, m3, m4, m5, m6, m7, m8] = matrix, b01 = m8 * m4 - m5 * m7, b11 = -m8 * m3 + m5 * m6, b21 = m7 * m3 - m4 * m6;
        return m0 * b01 + m1 * b11 + m2 * b21;
      }
      function determinant4(matrix) {
        const [m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14, m15] = matrix, b00 = m0 * m5 - m1 * m4, b01 = m0 * m6 - m2 * m4, b02 = m0 * m7 - m3 * m4, b03 = m1 * m6 - m2 * m5, b04 = m1 * m7 - m3 * m5, b05 = m2 * m7 - m3 * m6, b06 = m8 * m13 - m9 * m12, b07 = m8 * m14 - m10 * m12, b08 = m8 * m15 - m11 * m12, b09 = m9 * m14 - m10 * m13, b10 = m9 * m15 - m11 * m13, b11 = m10 * m15 - m11 * m14;
        return b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
      }
      function transpose2(matrix) {
        const [m0, m1, m2, m3] = matrix;
        return [
          m0,
          m2,
          m1,
          m3
        ];
      }
      function transpose3(matrix) {
        const [m0, m1, m2, m3, m4, m5, m6, m7, m8] = matrix;
        return [
          m0,
          m3,
          m6,
          m1,
          m4,
          m7,
          m2,
          m5,
          m8
        ];
      }
      function transpose4(matrix) {
        const [m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14, m15] = matrix;
        return [
          m0,
          m4,
          m8,
          m12,
          m1,
          m5,
          m9,
          m13,
          m2,
          m6,
          m10,
          m14,
          m3,
          m7,
          m11,
          m15
        ];
      }
      function invert2(matrix) {
        const [m0, m1, m2, m3] = matrix, determinant = determinant2(matrix);
        return [
          +m3 / determinant,
          -m1 / determinant,
          -m2 / determinant,
          +m0 / determinant
        ];
      }
      function invert3(matrix) {
        const [m0, m1, m2, m3, m4, m5, m6, m7, m8] = matrix, determinant = determinant3(matrix), b01 = m8 * m4 - m5 * m7, b11 = -m8 * m3 + m5 * m6, b21 = m7 * m3 - m4 * m6;
        return [
          b01 / determinant,
          (-m8 * m1 + m2 * m7) / determinant,
          (m5 * m1 - m2 * m4) / determinant,
          b11 / determinant,
          (m8 * m0 - m2 * m6) / determinant,
          (-m5 * m0 + m2 * m3) / determinant,
          b21 / determinant,
          (-m7 * m0 + m1 * m6) / determinant,
          (m4 * m0 - m1 * m3) / determinant
        ];
      }
      function invert4(matrix) {
        const [m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14, m15] = matrix, determinant = determinant4(matrix), b00 = m0 * m5 - m1 * m4, b01 = m0 * m6 - m2 * m4, b02 = m0 * m7 - m3 * m4, b03 = m1 * m6 - m2 * m5, b04 = m1 * m7 - m3 * m5, b05 = m2 * m7 - m3 * m6, b06 = m8 * m13 - m9 * m12, b07 = m8 * m14 - m10 * m12, b08 = m8 * m15 - m11 * m12, b09 = m9 * m14 - m10 * m13, b10 = m9 * m15 - m11 * m13, b11 = m10 * m15 - m11 * m14;
        return [
          (m5 * b11 - m6 * b10 + m7 * b09) / determinant,
          (m2 * b10 - m1 * b11 - m3 * b09) / determinant,
          (m13 * b05 - m14 * b04 + m15 * b03) / determinant,
          (m10 * b04 - m9 * b05 - m11 * b03) / determinant,
          (m6 * b08 - m4 * b11 - m7 * b07) / determinant,
          (m0 * b11 - m2 * b08 + m3 * b07) / determinant,
          (m14 * b02 - m12 * b05 - m15 * b01) / determinant,
          (m8 * b05 - m10 * b02 + m11 * b01) / determinant,
          (m4 * b10 - m5 * b08 + m7 * b06) / determinant,
          (m1 * b08 - m0 * b10 - m3 * b06) / determinant,
          (m12 * b04 - m13 * b02 + m15 * b00) / determinant,
          (m9 * b02 - m8 * b04 - m11 * b00) / determinant,
          (m5 * b07 - m4 * b09 - m6 * b06) / determinant,
          (m0 * b09 - m1 * b07 + m2 * b06) / determinant,
          (m13 * b01 - m12 * b03 - m14 * b00) / determinant,
          (m8 * b03 - m9 * b01 + m10 * b00) / determinant
        ];
      }
      function scale4(matrix, vector) {
        const [x, y, z] = vector, [m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14, m15] = matrix;
        return [
          m0 * x,
          m1 * x,
          m2 * x,
          m3 * x,
          m4 * y,
          m5 * y,
          m6 * y,
          m7 * y,
          m8 * z,
          m9 * z,
          m10 * z,
          m11 * z,
          m12 * 1,
          m13 * 1,
          m14 * 1,
          m15 * 1
        ];
      }
      function rotate4(matrix, angle, vector) {
        const [x, y, z] = (0, _vector.normalise3)(vector), [m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14, m15] = matrix, s = Math.sin(angle), c = Math.cos(angle), t = 1 - c, b00 = x * x * t + c, b01 = y * x * t + z * s, b02 = z * x * t - y * s, b10 = x * y * t - z * s, b11 = y * y * t + c, b12 = z * y * t + x * s, b20 = x * z * t + y * s, b21 = y * z * t - x * s, b22 = z * z * t + c;
        return [
          m0 * b00 + m4 * b01 + m8 * b02,
          m1 * b00 + m5 * b01 + m9 * b02,
          m2 * b00 + m6 * b01 + m10 * b02,
          m3 * b00 + m7 * b01 + m11 * b02,
          m0 * b10 + m4 * b11 + m8 * b12,
          m1 * b10 + m5 * b11 + m9 * b12,
          m2 * b10 + m6 * b11 + m10 * b12,
          m3 * b10 + m7 * b11 + m11 * b12,
          m0 * b20 + m4 * b21 + m8 * b22,
          m1 * b20 + m5 * b21 + m9 * b22,
          m2 * b20 + m6 * b21 + m10 * b22,
          m3 * b20 + m7 * b21 + m11 * b22,
          m12,
          m13,
          m14,
          m15
        ];
      }
      function translate4(matrix, vector) {
        const [x, y, z] = vector, [m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14, m15] = matrix;
        return [
          m0,
          m1,
          m2,
          m3,
          m4,
          m5,
          m6,
          m7,
          m8,
          m9,
          m10,
          m11,
          m0 * x + m4 * y + m8 * z + m12,
          m1 * x + m5 * y + m9 * z + m13,
          m2 * x + m6 * y + m10 * z + m14,
          m3 * x + m7 * y + m11 * z + m15
        ];
      }
      function perspective4(fieldOfView, aspectRatio, zNear, zFar) {
        const f = 1 / Math.tan(fieldOfView / 2), nf = 1 / (zNear - zFar);
        return [
          f / aspectRatio,
          0,
          0,
          0,
          0,
          f,
          0,
          0,
          0,
          0,
          (zFar + zNear) * nf,
          -1,
          0,
          0,
          2 * zFar * zNear * nf,
          0
        ];
      }
      var _default = {
        identity2,
        identity3,
        identity4,
        multiply2,
        multiply3,
        multiply4,
        determinant2,
        determinant3,
        determinant4,
        transpose2,
        transpose3,
        transpose4,
        invert2,
        invert3,
        invert4,
        scale4,
        rotate4,
        translate4,
        perspective4
      };
    }
  });

  // lib/utilities/matrix.js
  var require_matrix2 = __commonJS({
    "lib/utilities/matrix.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get normalsMatrixFromRotationsMatrix() {
          return normalsMatrixFromRotationsMatrix;
        },
        get offsetsMatrixFromOffsets() {
          return offsetsMatrixFromOffsets;
        },
        get positionMatrixFromDistance() {
          return positionMatrixFromDistance;
        },
        get positionMatrixFromNothing() {
          return positionMatrixFromNothing;
        },
        get positionMatrixFromPosition() {
          return positionMatrixFromPosition;
        },
        get projectionMatrixFromCameraAndCanvas() {
          return projectionMatrixFromCameraAndCanvas;
        },
        get rotationsMatrixFromAngles() {
          return rotationsMatrixFromAngles;
        },
        get rotationsMatrixFromRotations() {
          return rotationsMatrixFromRotations;
        },
        get scaleMatrixFromScale() {
          return scaleMatrixFromScale;
        }
      });
      var _vector = require_vector();
      var _array = require_array2();
      var _constants = require_constants();
      var _matrix = require_matrix();
      function scaleMatrixFromScale(scale) {
        let scaleMatrix = (0, _matrix.identity4)();
        scaleMatrix = (0, _matrix.scale4)(scaleMatrix, scale);
        return scaleMatrix;
      }
      function offsetsMatrixFromOffsets(offsets) {
        let offsetsMatrix = (0, _matrix.identity4)();
        offsetsMatrix = (0, _matrix.translate4)(offsetsMatrix, offsets);
        return offsetsMatrix;
      }
      function positionMatrixFromNothing() {
        let positionMatrix = (0, _matrix.identity4)();
        return positionMatrix;
      }
      function positionMatrixFromDistance(distance) {
        let positionMatrix = (0, _matrix.identity4)();
        const x = 0, y = 0, z = -distance;
        positionMatrix = (0, _matrix.translate4)(positionMatrix, [
          x,
          y,
          z
        ]);
        return positionMatrix;
      }
      function positionMatrixFromPosition(position) {
        let positionMatrix = (0, _matrix.identity4)();
        positionMatrix = (0, _matrix.translate4)(positionMatrix, position);
        return positionMatrix;
      }
      function rotationsMatrixFromAngles(angles, reverseOrder = false) {
        let rotationsMatrix = (0, _matrix.identity4)();
        const firstAngle = (0, _array.first)(angles), secondAngle = (0, _array.second)(angles), thirdAngle = (0, _array.third)(angles), xAngle = firstAngle, yAngle = secondAngle, zAngle = thirdAngle, xAxis = [
          1,
          0,
          0
        ], yAxis = [
          0,
          1,
          0
        ], zAxis = [
          0,
          0,
          1
        ];
        if (reverseOrder) {
          rotationsMatrix = (0, _matrix.rotate4)(rotationsMatrix, zAngle, zAxis);
          rotationsMatrix = (0, _matrix.rotate4)(rotationsMatrix, yAngle, yAxis);
          rotationsMatrix = (0, _matrix.rotate4)(rotationsMatrix, xAngle, xAxis);
        } else {
          rotationsMatrix = (0, _matrix.rotate4)(rotationsMatrix, xAngle, xAxis);
          rotationsMatrix = (0, _matrix.rotate4)(rotationsMatrix, yAngle, yAxis);
          rotationsMatrix = (0, _matrix.rotate4)(rotationsMatrix, zAngle, zAxis);
        }
        return rotationsMatrix;
      }
      function rotationsMatrixFromRotations(rotations) {
        const scalar = _constants.DEGREES_TO_RADIANS_MULTIPLIER, angles = (0, _vector.scale3)(rotations, scalar), rotationsMatrix = rotationsMatrixFromAngles(angles);
        return rotationsMatrix;
      }
      function normalsMatrixFromRotationsMatrix(rotationsMatrix) {
        let normalsMatrix = (0, _matrix.invert4)(rotationsMatrix);
        normalsMatrix = (0, _matrix.transpose4)(normalsMatrix);
        return normalsMatrix;
      }
      function projectionMatrixFromCameraAndCanvas(camera, canvas) {
        const zFar = camera.getZFar(), zNear = camera.getZNear(), width = canvas.getWidth(), height = canvas.getHeight(), fieldOfView = camera.getFieldOfView(), aspectRatio = width / height, projectionMatrix = (0, _matrix.perspective4)(fieldOfView, aspectRatio, zNear, zFar);
        return projectionMatrix;
      }
    }
  });

  // lib/utilities/transform.js
  var require_transform = __commonJS({
    "lib/utilities/transform.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "composeTransform", {
        enumerable: true,
        get: function() {
          return composeTransform;
        }
      });
      var _matrix = require_matrix();
      var _vector = require_vector();
      var _matrix1 = require_matrix2();
      function composeTransform(scale, position, rotations) {
        let matrix = null;
        if (scale !== null) {
          const scaleMatrix = (0, _matrix1.scaleMatrixFromScale)(scale);
          matrix = matrix === null ? scaleMatrix : (0, _matrix.multiply4)(scaleMatrix, matrix);
        }
        if (rotations !== null) {
          const rotationsMatrix = (0, _matrix1.rotationsMatrixFromRotations)(rotations);
          matrix = matrix === null ? rotationsMatrix : (0, _matrix.multiply4)(rotationsMatrix, matrix);
        }
        if (position !== null) {
          const positionMatrix = (0, _matrix1.positionMatrixFromPosition)(position);
          matrix = matrix === null ? positionMatrix : (0, _matrix.multiply4)(positionMatrix, matrix);
        }
        const transform = matrix === null ? (vector) => vector : (vector) => (0, _vector.transform4)([
          ...vector,
          1
        ], matrix).slice(0, 3);
        return transform;
      }
    }
  });

  // lib/element/mask.js
  var require_mask = __commonJS({
    "lib/element/mask.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Mask;
        }
      });
      var _element = /* @__PURE__ */ _interop_require_default(require_element());
      var _maskingFacet = /* @__PURE__ */ _interop_require_default(require_maskingFacet());
      var _array = require_array2();
      var _transform = require_transform();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Mask = class _Mask extends _element.default {
        constructor(reference, transform) {
          super();
          this.reference = reference;
          this.transform = transform;
        }
        getReference() {
          return this.reference;
        }
        getTransform() {
          return this.transform;
        }
        retrieveMaskingFacets() {
          const childElements = this.getChildElements(), facets = retrieveFacets(childElements), maskingFacets = facets.map((facet) => {
            const maskingFacet = _maskingFacet.default.fromFacet(facet);
            return maskingFacet;
          });
          return maskingFacets;
        }
        maskElement(element, marginOfError) {
          const maskingFacets = this.retrieveMaskingFacets(), childElements = element.getChildElements();
          maskElement(element, maskingFacets, marginOfError);
          childElements.forEach((childElement) => {
            maskElement(childElement, maskingFacets, marginOfError);
          });
        }
        applyTransform(transform) {
          const childElements = this.getChildElements();
          childElements.forEach((childElement) => {
            childElement.applyTransform(transform);
          });
        }
        createFacets(marginOfError) {
          const childElements = this.getChildElements();
          childElements.forEach((childElement) => {
            childElement.createFacets(marginOfError);
          });
        }
        maskFacets(masks, marginOfError) {
          const childElements = this.getChildElements();
          childElements.forEach((childElement) => {
            childElement.maskFacets(masks, marginOfError);
          });
          this.applyTransform(this.transform);
        }
        addFacets(colourRenderer, textureRenderer) {
        }
        static fromProperties(properties) {
          const { reference, scale = null, position = null, rotations = null } = properties, transform = (0, _transform.composeTransform)(scale, position, rotations), mask = _element.default.fromProperties(_Mask, properties, reference, transform);
          return mask;
        }
      };
      function retrieveFacets(childElements, facets = []) {
        childElements.forEach((childElement) => {
          const element = childElement, elementFacets = element.getFacets(), childElements2 = element.getChildElements();
          (0, _array.add)(facets, elementFacets);
          retrieveFacets(childElements2, facets);
        });
        return facets;
      }
      function maskElement(element, maskingFacets, marginOfError) {
        let facets = element.getFacets();
        maskingFacets.forEach((maskingFacet) => {
          const unmaskedFacets = [];
          facets.forEach((facet) => {
            maskingFacet.maskFacet(facet, unmaskedFacets, marginOfError);
          });
          facets = unmaskedFacets;
        });
        element.setFacets(facets);
        const childElements = element.getChildElements();
        childElements.forEach((childElement) => {
          const element2 = childElement;
          maskElement(element2, maskingFacets, marginOfError);
        });
      }
    }
  });

  // lib/utilities/element.js
  var require_element2 = __commonJS({
    "lib/utilities/element.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get elementFromChildElements() {
          return elementFromChildElements;
        },
        get elementsFromChildElements() {
          return elementsFromChildElements;
        }
      });
      function elementsFromChildElements(childElements, Class) {
        const elements = childElements.reduce((elements2, childElement) => {
          if (Class.prototype.isPrototypeOf(childElement)) {
            const element = childElement;
            elements2.push(element);
          }
          return elements2;
        }, []);
        return elements;
      }
      function elementFromChildElements(childElements, Class) {
        const element = childElements.reduce((element2, childElement) => {
          if (element2 === null) {
            if (Class.prototype.isPrototypeOf(childElement)) {
              element2 = childElement;
            }
          }
          return element2;
        }, null);
        return element;
      }
    }
  });

  // lib/element/canvas.js
  var require_canvas = __commonJS({
    "lib/element/canvas.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return CanvasElement;
        }
      });
      var _mask = /* @__PURE__ */ _interop_require_default(require_mask());
      var _element = /* @__PURE__ */ _interop_require_default(require_element());
      var _transform = require_transform();
      var _element1 = require_element2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var CanvasElement = class extends _element.default {
        constructor(maskReference, transform, facets, masks) {
          super();
          this.maskReference = maskReference;
          this.transform = transform;
          this.facets = facets;
          this.masks = masks;
        }
        getMaskReference() {
          return this.maskReference;
        }
        getTransform() {
          return this.transform;
        }
        getFacets() {
          return this.facets;
        }
        getMasks() {
          return this.masks;
        }
        setFacets(facets) {
          this.facets = facets;
        }
        applyMask(masks, marginOfError) {
          if (this.maskReference !== null) {
            const mask = masks.find((mask2) => {
              const reference = mask2.getReference();
              if (reference === this.maskReference) {
                return true;
              }
            }) || null;
            if (mask !== null) {
              const element = this;
              mask.maskElement(element, marginOfError);
            }
          }
        }
        applyTransform(transform) {
          const childElements = this.getChildElements();
          this.facets.forEach((facet) => {
            facet.applyTransform(transform);
          });
          childElements.forEach((childElement) => {
            childElement.applyTransform(transform);
          });
        }
        createFacets(marginOfError) {
          const childElements = this.getChildElements();
          childElements.forEach((childElement) => {
            childElement.createFacets(marginOfError);
          });
        }
        maskFacets(masks, marginOfError) {
          masks = [
            ...masks,
            ...this.masks
          ];
          const childElements = this.getChildElements();
          childElements.forEach((childElement) => {
            childElement.maskFacets(masks, marginOfError);
          });
          this.applyTransform(this.transform);
          this.applyMask(masks, marginOfError);
        }
        addFacets(colourRenderer, textureRenderer) {
          const childElements = this.getChildElements();
          childElements.forEach((childElement) => {
            childElement.addFacets(colourRenderer, textureRenderer);
          });
        }
        static fromProperties(Class, properties, ...remainingArguments) {
          const { childElements, scale = null, position = null, rotations = null, maskReference = null } = properties, transform = (0, _transform.composeTransform)(scale, position, rotations), facets = [], masks = (0, _element1.elementsFromChildElements)(childElements, _mask.default), canvasElement = _element.default.fromProperties(Class, properties, maskReference, transform, facets, masks, ...remainingArguments);
          return canvasElement;
        }
      };
    }
  });

  // lib/element/canvas/function.js
  var require_function = __commonJS({
    "lib/element/canvas/function.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return FunctionCanvasElement;
        }
      });
      var _canvas = /* @__PURE__ */ _interop_require_default(require_canvas());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var FunctionCanvasElement = class _FunctionCanvasElement extends _canvas.default {
        static fromProperties(properties) {
          const functionCanvasElement = _canvas.default.fromProperties(_FunctionCanvasElement, properties);
          return functionCanvasElement;
        }
      };
    }
  });

  // lib/utilities/elements.js
  var require_elements = __commonJS({
    "lib/utilities/elements.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "removeFalseyElements", {
        enumerable: true,
        get: function() {
          return removeFalseyElements;
        }
      });
      function removeFalseyElements(elements) {
        elements = elements.reduce((elements2, element) => {
          if (element) {
            elements2.push(element);
          }
          return elements2;
        }, []);
        return elements;
      }
    }
  });

  // lib/react.js
  var require_react = __commonJS({
    "lib/react.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _element = /* @__PURE__ */ _interop_require_default(require_element());
      var _function = /* @__PURE__ */ _interop_require_default(require_function());
      var _constants = require_constants();
      var _array = require_array2();
      var _elements = require_elements();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      function createElement(firstArgument, properties, ...childElements) {
        properties = properties || {};
        childElements = sanitiseChildElements(childElements);
        let element;
        if (_element.default.isPrototypeOf(firstArgument)) {
          const Class = firstArgument;
          Object.assign(properties, {
            childElements
          });
          element = Class.fromProperties(properties);
        } else if (typeof firstArgument === _constants.FUNCTION) {
          const func = firstArgument, childElements2 = (0, _array.guarantee)(func(properties));
          Object.assign(properties, {
            childElements: childElements2
          });
          element = _function.default.fromProperties(properties);
        }
        return element;
      }
      var React2 = {
        createElement
      };
      var _default = React2;
      function sanitiseChildElements(childElements) {
        childElements = (0, _array.flatten)(childElements);
        childElements = (0, _elements.removeFalseyElements)(childElements);
        return childElements;
      }
    }
  });

  // lib/xgl.js
  var require_xgl = __commonJS({
    "lib/xgl.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      var _react = /* @__PURE__ */ _interop_require_default(require_react());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      Object.assign(globalThis, {
        React: _react.default
      });
    }
  });

  // lib/mixins/depth.js
  var require_depth = __commonJS({
    "lib/mixins/depth.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _defaults = require_defaults();
      function clearDepth(depth = _defaults.DEFAULT_DEPTH) {
        this.context.clearDepth(depth);
      }
      function clearDepthBuffer() {
        const { DEPTH_BUFFER_BIT } = this.context, mask = DEPTH_BUFFER_BIT;
        this.context.clear(mask);
      }
      function enableDepthTesting() {
        const { DEPTH_TEST, LEQUAL } = this.context, capacity = DEPTH_TEST, depthComparisonFunction = LEQUAL;
        this.context.enable(capacity);
        this.context.depthFunc(depthComparisonFunction);
      }
      var depthMixins = {
        clearDepth,
        clearDepthBuffer,
        enableDepthTesting
      };
      var _default = depthMixins;
    }
  });

  // lib/errors.js
  var require_errors = __commonJS({
    "lib/errors.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get SHADER_ERROR() {
          return SHADER_ERROR;
        },
        get WEB_GL_CONTEXT_ERROR() {
          return WEB_GL_CONTEXT_ERROR;
        }
      });
      var SHADER_ERROR = "Unable to create the shader.";
      var WEB_GL_CONTEXT_ERROR = "Unable to get the WebGL context.";
    }
  });

  // lib/mixins/shader.js
  var require_shader = __commonJS({
    "lib/mixins/shader.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _errors = require_errors();
      function createShader(type, shaderSource) {
        const { COMPILE_STATUS } = this.context, pname = COMPILE_STATUS, shader = this.context.createShader(type);
        this.context.shaderSource(shader, shaderSource);
        this.context.compileShader(shader);
        const compileStatus = this.context.getShaderParameter(shader, pname);
        if (!compileStatus) {
          throw new Error(_errors.SHADER_ERROR);
        }
        return shader;
      }
      function createVertexShader(vertexShaderSource, canvas) {
        const { VERTEX_SHADER } = this.context, type = VERTEX_SHADER, vertexShader = this.createShader(type, vertexShaderSource);
        return vertexShader;
      }
      function createFragmentShader(fragmentShaderSource, canvas) {
        const { FRAGMENT_SHADER } = this.context, type = FRAGMENT_SHADER, fragmentShader = this.createShader(type, fragmentShaderSource);
        return fragmentShader;
      }
      var shaderMixins = {
        createShader,
        createVertexShader,
        createFragmentShader
      };
      var _default = shaderMixins;
    }
  });

  // lib/mixins/buffer.js
  var require_buffer = __commonJS({
    "lib/mixins/buffer.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      function createElementBuffer(data) {
        const { ELEMENT_ARRAY_BUFFER, STATIC_DRAW } = this.context, target = ELEMENT_ARRAY_BUFFER, usage = STATIC_DRAW, uint16Array = new Uint16Array(data), elementBuffer = this.context.createBuffer();
        this.context.bindBuffer(target, elementBuffer);
        this.context.bufferData(target, uint16Array, usage);
        return elementBuffer;
      }
      function bindElementBuffer(elementBuffer) {
        const { ELEMENT_ARRAY_BUFFER } = this.context, target = ELEMENT_ARRAY_BUFFER;
        this.context.bindBuffer(target, elementBuffer);
      }
      function createBuffer(data) {
        const { ARRAY_BUFFER, STATIC_DRAW } = this.context, target = ARRAY_BUFFER, usage = STATIC_DRAW, buffer = this.context.createBuffer(), float32Array = new Float32Array(data);
        this.context.bindBuffer(target, buffer);
        this.context.bufferData(target, float32Array, usage);
        return buffer;
      }
      function bindBuffer(buffer, attributeLocation, components) {
        const { ARRAY_BUFFER, FLOAT } = this.context, target = ARRAY_BUFFER, type = FLOAT, normalize = false, stride = 0, offset = 0;
        this.context.bindBuffer(target, buffer);
        this.context.vertexAttribPointer(attributeLocation, components, type, normalize, stride, offset);
        this.context.enableVertexAttribArray(attributeLocation);
      }
      var bufferMixins = {
        createElementBuffer,
        bindElementBuffer,
        createBuffer,
        bindBuffer
      };
      var _default = bufferMixins;
    }
  });

  // lib/mixins/colour.js
  var require_colour = __commonJS({
    "lib/mixins/colour.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      function clearColour(colour) {
        const [r, g, b, a = 1] = colour;
        this.context.clearColor(r, g, b, a);
      }
      function clearColourBuffer() {
        const { COLOR_BUFFER_BIT } = this.context, mask = COLOR_BUFFER_BIT;
        this.context.clear(mask);
      }
      var colourMixins = {
        clearColour,
        clearColourBuffer
      };
      var _default = colourMixins;
    }
  });

  // lib/mixins/matrix.js
  var require_matrix3 = __commonJS({
    "lib/mixins/matrix.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      function applyMatrix(uniformLocation, matrix) {
        const transpose = false;
        this.context.uniformMatrix4fv(uniformLocation, transpose, matrix);
      }
      var matrixMixins = {
        applyMatrix
      };
      var _default = matrixMixins;
    }
  });

  // lib/mixins/texture.js
  var require_texture = __commonJS({
    "lib/mixins/texture.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _constants = require_constants();
      function createTexture(image, index, repeat) {
        const { RGBA, LINEAR, UNSIGNED_BYTE, TEXTURE0, TEXTURE_2D, TEXTURE_WRAP_S, TEXTURE_WRAP_T, UNPACK_FLIP_Y_WEBGL, CLAMP_TO_EDGE, NEAREST, REPEAT, TEXTURE_MIN_FILTER } = this.context, target = TEXTURE0 + index, level = 0, internalFormat = RGBA, format = RGBA, type = UNSIGNED_BYTE, texture = this.context.createTexture();
        this.context.activeTexture(target);
        this.context.bindTexture(TEXTURE_2D, texture);
        this.context.pixelStorei(UNPACK_FLIP_Y_WEBGL, true);
        this.context.texImage2D(TEXTURE_2D, level, internalFormat, format, type, image);
        if (repeat) {
          this.context.texParameteri(TEXTURE_2D, TEXTURE_WRAP_S, REPEAT);
          this.context.texParameteri(TEXTURE_2D, TEXTURE_WRAP_T, REPEAT);
        } else {
          this.context.texParameteri(TEXTURE_2D, TEXTURE_WRAP_S, CLAMP_TO_EDGE);
          this.context.texParameteri(TEXTURE_2D, TEXTURE_WRAP_T, CLAMP_TO_EDGE);
        }
        this.context.texParameteri(TEXTURE_2D, TEXTURE_MIN_FILTER, LINEAR);
        return texture;
      }
      function enableAnisotropicFiltering() {
        const extension = this.context.getExtension(_constants.EXT_TEXTURE_FILTER_ANISOTROPIC) || this.context.getExtension(_constants.MOZ_EXT_TEXTURE_FILTER_ANISOTROPIC) || this.context.getExtension(_constants.WEBKIT_EXT_TEXTURE_FILTER_ANISOTROPIC);
        if (extension) {
          const { TEXTURE_2D } = this.context, { MAX_TEXTURE_MAX_ANISOTROPY_EXT, TEXTURE_MAX_ANISOTROPY_EXT } = extension, maximum = this.context.getParameter(MAX_TEXTURE_MAX_ANISOTROPY_EXT);
          this.context.texParameterf(TEXTURE_2D, TEXTURE_MAX_ANISOTROPY_EXT, maximum);
        }
      }
      var textureMixins = {
        createTexture,
        enableAnisotropicFiltering
      };
      var _default = textureMixins;
    }
  });

  // lib/mixins/program.js
  var require_program = __commonJS({
    "lib/mixins/program.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      function createProgram(vertexShader, fragmentShader) {
        const program = this.context.createProgram();
        this.context.attachShader(program, vertexShader);
        this.context.attachShader(program, fragmentShader);
        this.context.linkProgram(program);
        return program;
      }
      function useProgram(program) {
        this.context.useProgram(program);
      }
      var programMixins = {
        createProgram,
        useProgram
      };
      var _default = programMixins;
    }
  });

  // lib/mixins/blending.js
  var require_blending = __commonJS({
    "lib/mixins/blending.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      function enableBlending() {
        const { BLEND, SRC_ALPHA, ONE } = this.context, capacity = BLEND, sourceFactor = SRC_ALPHA, destinationFactor = ONE;
        this.context.enable(capacity);
        this.context.blendFunc(sourceFactor, destinationFactor);
      }
      var blendingMixins = {
        enableBlending
      };
      var _default = blendingMixins;
    }
  });

  // lib/mixins/location.js
  var require_location = __commonJS({
    "lib/mixins/location.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      function getUniformLocation(program, name) {
        return this.context.getUniformLocation(program, name);
      }
      function getAttributeLocation(program, name) {
        return this.context.getAttribLocation(program, name);
      }
      function setUniformLocationIntegerValue(uniformLocation, integerValue) {
        this.context.uniform1i(uniformLocation, integerValue);
      }
      var locationMixins = {
        getUniformLocation,
        getAttributeLocation,
        setUniformLocationIntegerValue
      };
      var _default = locationMixins;
    }
  });

  // lib/canvas.js
  var require_canvas2 = __commonJS({
    "lib/canvas.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Canvas;
        }
      });
      var _depth = /* @__PURE__ */ _interop_require_default(require_depth());
      var _shader = /* @__PURE__ */ _interop_require_default(require_shader());
      var _buffer = /* @__PURE__ */ _interop_require_default(require_buffer());
      var _colour = /* @__PURE__ */ _interop_require_default(require_colour());
      var _matrix = /* @__PURE__ */ _interop_require_default(require_matrix3());
      var _texture = /* @__PURE__ */ _interop_require_default(require_texture());
      var _program = /* @__PURE__ */ _interop_require_default(require_program());
      var _blending = /* @__PURE__ */ _interop_require_default(require_blending());
      var _location = /* @__PURE__ */ _interop_require_default(require_location());
      var _errors = require_errors();
      var _constants = require_constants();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Canvas = class {
        constructor(selector = _constants.CANVAS) {
          const domElement = domElementFromSelector(selector), context = contextFromDOMElement(domElement);
          this.domElement = domElement;
          this.context = context;
          this.enableDepthTesting();
        }
        getDOMElement() {
          return this.domElement;
        }
        getContext() {
          return this.context;
        }
        getWidth() {
          return this.domElement.width;
        }
        getHeight() {
          return this.domElement.height;
        }
        getClientWidth() {
          return this.domElement.clientWidth;
        }
        getClientHeight() {
          return this.domElement.clientHeight;
        }
        setWidth(width) {
          this.domElement.setAttribute(_constants.WIDTH, width);
        }
        setHeight(height) {
          this.domElement.setAttribute(_constants.HEIGHT, height);
        }
        resize(width, height) {
          const x = 0, y = 0;
          this.setWidth(width);
          this.setHeight(height);
          this.context.viewport(x, y, width, height);
        }
        clear(colour) {
          this.clearColour(colour);
          this.clearDepth();
          this.clearDepthBuffer();
          this.clearColourBuffer();
        }
        render(renderer, offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix) {
          const offsetsMatrixUniformLocation = renderer.getOffsetsMatrixUniformLocation(), normalsMatrixUniformLocation = renderer.getNormalsMatrixUniformLocation(), positionMatrixUniformLocation = renderer.getPositionMatrixUniformLocation(), rotationsMatrixUniformLocation = renderer.getRotationsMatrixUniformLocation(), projectionMatrixUniformLocation = renderer.getProjectionMatrixUniformLocation();
          this.applyMatrix(offsetsMatrixUniformLocation, offsetsMatrix);
          this.applyMatrix(normalsMatrixUniformLocation, normalsMatrix);
          this.applyMatrix(positionMatrixUniformLocation, positionMatrix);
          this.applyMatrix(rotationsMatrixUniformLocation, rotationsMatrix);
          this.applyMatrix(projectionMatrixUniformLocation, projectionMatrix);
        }
        drawElements(start, finish) {
          const { TRIANGLES, UNSIGNED_SHORT } = this.context, mode = TRIANGLES, type = UNSIGNED_SHORT, count = finish - start, offset = start * 2;
          this.context.drawElements(mode, count, type, offset);
        }
      };
      Object.assign(Canvas.prototype, _depth.default);
      Object.assign(Canvas.prototype, _shader.default);
      Object.assign(Canvas.prototype, _buffer.default);
      Object.assign(Canvas.prototype, _colour.default);
      Object.assign(Canvas.prototype, _matrix.default);
      Object.assign(Canvas.prototype, _texture.default);
      Object.assign(Canvas.prototype, _program.default);
      Object.assign(Canvas.prototype, _blending.default);
      Object.assign(Canvas.prototype, _location.default);
      function domElementFromSelector(selector) {
        const domElement = typeof selector === _constants.STRING ? document.querySelectorAll(selector)[0] : selector;
        return domElement;
      }
      function contextFromDOMElement(domElement) {
        const context = domElement.getContext(_constants.WEBGL);
        if (!context) {
          throw new Error(_errors.WEB_GL_CONTEXT_ERROR);
        }
        return context;
      }
    }
  });

  // lib/renderer.js
  var require_renderer = __commonJS({
    "lib/renderer.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get createProgram() {
          return createProgram;
        },
        get default() {
          return Renderer;
        }
      });
      var _array = require_array2();
      var Renderer = class {
        constructor(facets, program, rendererData, rendererBuffers, uniformLocations, attributeLocations) {
          this.facets = facets;
          this.program = program;
          this.rendererData = rendererData;
          this.rendererBuffers = rendererBuffers;
          this.uniformLocations = uniformLocations;
          this.attributeLocations = attributeLocations;
        }
        getFacets() {
          return this.facets;
        }
        getProgram() {
          return this.program;
        }
        getRendererData() {
          return this.rendererData;
        }
        getRendererBuffers() {
          return this.rendererBuffers;
        }
        getUniformLocations() {
          return this.uniformLocations;
        }
        getAttributeLocations() {
          return this.attributeLocations;
        }
        getCount() {
          return this.rendererData.getCount();
        }
        getOffsetsMatrixUniformLocation() {
          return this.uniformLocations.getOffsetsMatrixUniformLocation();
        }
        getNormalsMatrixUniformLocation() {
          return this.uniformLocations.getNormalsMatrixUniformLocation();
        }
        getPositionMatrixUniformLocation() {
          return this.uniformLocations.getPositionMatrixUniformLocation();
        }
        getRotationsMatrixUniformLocation() {
          return this.uniformLocations.getRotationsMatrixUniformLocation();
        }
        getProjectionMatrixUniformLocation() {
          return this.uniformLocations.getProjectionMatrixUniformLocation();
        }
        getVertexPositionAttributeLocation() {
          return this.attributeLocations.getVertexPositionAttributeLocation();
        }
        getVertexNormalAttributeLocation() {
          return this.attributeLocations.getVertexNormalAttributeLocation();
        }
        addFacets(facets) {
          (0, _array.add)(this.facets, facets);
        }
      };
      function createProgram(vertexShaderSource, fragmentShaderSource, canvas) {
        const vertexShader = canvas.createVertexShader(vertexShaderSource), fragmentShader = canvas.createFragmentShader(fragmentShaderSource), program = canvas.createProgram(vertexShader, fragmentShader);
        return program;
      }
    }
  });

  // lib/renderer/data.js
  var require_data = __commonJS({
    "lib/renderer/data.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return RendererData;
        }
      });
      var _array = require_array2();
      var RendererData = class {
        constructor(vertexPositionsData, vertexNormalsData, vertexIndexesData) {
          this.vertexPositionsData = vertexPositionsData;
          this.vertexNormalsData = vertexNormalsData;
          this.vertexIndexesData = vertexIndexesData;
        }
        getCount() {
          const vertexIndexesDataLength = this.vertexIndexesData.length, count = vertexIndexesDataLength;
          return count;
        }
        getVertexPositionsData() {
          return this.vertexPositionsData;
        }
        getVertexNormalsData() {
          return this.vertexNormalsData;
        }
        getVertexIndexesData() {
          return this.vertexIndexesData;
        }
        addVertexPositions(vertexPositions) {
          const vertexPositionsData = (0, _array.flatten)(vertexPositions);
          (0, _array.add)(this.vertexPositionsData, vertexPositionsData);
        }
        addVertexNormals(vertexNormals) {
          const vertexNormalsData = (0, _array.flatten)(vertexNormals);
          (0, _array.add)(this.vertexNormalsData, vertexNormalsData);
        }
        addVertexIndexes(vertexIndexes) {
          const vertexIndexesData = vertexIndexes;
          (0, _array.add)(this.vertexIndexesData, vertexIndexesData);
        }
        static fromNothing(Class, ...remainingArguments) {
          const vertexPositionsData = [], vertexNormalsData = [], vertexIndexesData = [], rendererData = new Class(vertexPositionsData, vertexNormalsData, vertexIndexesData, ...remainingArguments);
          return rendererData;
        }
      };
    }
  });

  // lib/renderer/data/colour.js
  var require_colour2 = __commonJS({
    "lib/renderer/data/colour.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ColourRendererData;
        }
      });
      var _data = /* @__PURE__ */ _interop_require_default(require_data());
      var _array = require_array2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ColourRendererData = class _ColourRendererData extends _data.default {
        constructor(vertexPositionsData, vertexNormalsData, vertexIndexesData, vertexColoursData) {
          super(vertexPositionsData, vertexNormalsData, vertexIndexesData);
          this.vertexColoursData = vertexColoursData;
        }
        getVertexColoursData() {
          return this.vertexColoursData;
        }
        addVertexColours(vertexColours) {
          const vertexColoursData = (0, _array.flatten)(vertexColours);
          (0, _array.add)(this.vertexColoursData, vertexColoursData);
        }
        static fromNothing() {
          const vertexColoursData = [], colourRendererData = _data.default.fromNothing(_ColourRendererData, vertexColoursData);
          return colourRendererData;
        }
      };
    }
  });

  // lib/renderer/source/lighting.js
  var require_lighting = __commonJS({
    "lib/renderer/source/lighting.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get default() {
          return _default;
        },
        get normalsMatrixName() {
          return normalsMatrixName;
        },
        get vertexNormalAttributeName() {
          return vertexNormalAttributeName;
        }
      });
      var normalsMatrixName = "uNormalsMatrix";
      var vertexNormalAttributeName = "aVertexNormal";
      var lightingSource = new String(`
  
        uniform mat4 ${normalsMatrixName};

        attribute vec3 ${vertexNormalAttributeName};

        vec3 directionalLightColour = vec3(1, 1, 1),
             directionalVector = normalize(vec3(1.0, 1.0, 1.0));
          
        vec3 calculateLighting() {
          vec4 transformedNormal = ${normalsMatrixName} * vec4(${vertexNormalAttributeName}, 1.0);            

          float directional = (dot(transformedNormal.xyz, directionalVector) + 1.0) / 2.0;
          
          vec3 lighting = (directionalLightColour * directional);
          
          return lighting;
        }

      `);
      var _default = lightingSource;
    }
  });

  // lib/renderer/source/position.js
  var require_position = __commonJS({
    "lib/renderer/source/position.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get default() {
          return _default;
        },
        get offsetsMatrixName() {
          return offsetsMatrixName;
        },
        get positionMatrixName() {
          return positionMatrixName;
        },
        get projectionMatrixName() {
          return projectionMatrixName;
        },
        get rotationsMatrixName() {
          return rotationsMatrixName;
        },
        get vertexPositionAttributeName() {
          return vertexPositionAttributeName;
        }
      });
      var offsetsMatrixName = "uOffsetsMatrix";
      var positionMatrixName = "uPositionMatrix";
      var rotationsMatrixName = "uRotationsMatrix";
      var projectionMatrixName = "uPerspectiveMatrix";
      var vertexPositionAttributeName = "aVertexPosition";
      var positionSource = new String(`
  
        uniform mat4 ${offsetsMatrixName},
                     ${rotationsMatrixName},
                     ${positionMatrixName},
                     ${projectionMatrixName};
        
        attribute vec4 ${vertexPositionAttributeName};

        vec4 calculatePosition() {
          vec4 position = ${projectionMatrixName} * ${positionMatrixName} * ${rotationsMatrixName} * ${offsetsMatrixName} * ${vertexPositionAttributeName};
          
          return position;
        }
        
      `);
      var _default = positionSource;
    }
  });

  // lib/renderer/source/colour/vertexShader.js
  var require_vertexShader = __commonJS({
    "lib/renderer/source/colour/vertexShader.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get default() {
          return _default;
        },
        get vertexColourAttributeName() {
          return vertexColourAttributeName;
        }
      });
      var _lighting = /* @__PURE__ */ _interop_require_default(require_lighting());
      var _position = /* @__PURE__ */ _interop_require_default(require_position());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var vertexColourAttributeName = "aVertexColour";
      var vertexShaderSource = new String(`
    
        attribute vec4 ${vertexColourAttributeName};

        ${_lighting.default}
      
        ${_position.default}
    
        varying highp vec3 vLighting;
        
        varying lowp vec4 vColour;
        
        void main() {
          vLighting = calculateLighting();

          gl_Position = calculatePosition();

          vColour = ${vertexColourAttributeName};                    
        }
        
      `);
      var _default = vertexShaderSource;
    }
  });

  // lib/renderer/source/colour/fragmentShader.js
  var require_fragmentShader = __commonJS({
    "lib/renderer/source/colour/fragmentShader.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var fragmentShaderSource = new String(`
        
        varying lowp vec4 vColour;
              
        varying highp vec3 vLighting;

        void main() {
          gl_FragColor = vec4(vColour.rgb * vLighting, vColour.a);
        }
        
      `);
      var _default = fragmentShaderSource;
    }
  });

  // lib/renderer/buffers.js
  var require_buffers = __commonJS({
    "lib/renderer/buffers.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return RendererBuffers;
        }
      });
      var vertexNormalComponents = 3;
      var vertexPositionComponents = 3;
      var RendererBuffers = class {
        constructor(vertexPositionsBuffer, vertexNormalsBuffer, vertexIndexesElementBuffer) {
          this.vertexPositionsBuffer = vertexPositionsBuffer;
          this.vertexNormalsBuffer = vertexNormalsBuffer;
          this.vertexIndexesElementBuffer = vertexIndexesElementBuffer;
        }
        createVertexPositionsBuffer(vertexPositionsData, canvas) {
          this.vertexPositionsBuffer = canvas.createBuffer(vertexPositionsData);
        }
        createVertexNormalsBuffer(vertexNormalsData, canvas) {
          this.vertexNormalsBuffer = canvas.createBuffer(vertexNormalsData);
        }
        createVertexIndexesElementBuffer(vertexIndexesData, canvas) {
          this.vertexIndexesElementBuffer = canvas.createElementBuffer(vertexIndexesData);
        }
        bindVertexNormalsBuffer(vertexNormalAttributeLocation, canvas) {
          canvas.bindBuffer(this.vertexNormalsBuffer, vertexNormalAttributeLocation, vertexNormalComponents);
        }
        bindVertexPositionsBuffer(vertexPositionAttributeLocation, canvas) {
          canvas.bindBuffer(this.vertexPositionsBuffer, vertexPositionAttributeLocation, vertexPositionComponents);
        }
        bindVertexIndexesElementBuffer(canvas) {
          canvas.bindElementBuffer(this.vertexIndexesElementBuffer);
        }
        createBuffers(vertexPositionsData, vertexNormalsData, vertexIndexesData, canvas) {
          this.createVertexPositionsBuffer(vertexPositionsData, canvas);
          this.createVertexNormalsBuffer(vertexNormalsData, canvas);
          this.createVertexIndexesElementBuffer(vertexIndexesData, canvas);
        }
        bindBuffers(vertexNormalAttributeLocation, vertexPositionAttributeLocation, canvas) {
          this.bindVertexNormalsBuffer(vertexNormalAttributeLocation, canvas);
          this.bindVertexPositionsBuffer(vertexPositionAttributeLocation, canvas);
          this.bindVertexIndexesElementBuffer(canvas);
        }
        static fromNothing(Class, ...remainingArguments) {
          const vertexPositionsBuffer = null, vertexNormalsBuffer = null, vertexIndexesElementBuffer = null, rendererBuffers = new Class(vertexPositionsBuffer, vertexNormalsBuffer, vertexIndexesElementBuffer, ...remainingArguments);
          return rendererBuffers;
        }
      };
    }
  });

  // lib/renderer/buffers/colour.js
  var require_colour3 = __commonJS({
    "lib/renderer/buffers/colour.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ColourRendererBuffers;
        }
      });
      var _buffers = /* @__PURE__ */ _interop_require_default(require_buffers());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var vertexColourComponents = 4;
      var ColourRendererBuffers = class _ColourRendererBuffers extends _buffers.default {
        constructor(vertexPositionsBuffer, vertexNormalsBuffer, vertexIndexesElementBuffer, vertexColoursBuffer) {
          super(vertexPositionsBuffer, vertexNormalsBuffer, vertexIndexesElementBuffer);
          this.vertexColoursBuffer = vertexColoursBuffer;
        }
        createVertexColoursBuffer(vertexColoursData, canvas) {
          this.vertexColoursBuffer = canvas.createBuffer(vertexColoursData);
        }
        bindVertexColoursBuffer(vertexColourAttributeLocation, canvas) {
          canvas.bindBuffer(this.vertexColoursBuffer, vertexColourAttributeLocation, vertexColourComponents);
        }
        createBuffers(vertexPositionsData, vertexNormalsData, vertexIndexesData, vertexColoursData, canvas) {
          super.createBuffers(vertexPositionsData, vertexNormalsData, vertexIndexesData, canvas);
          this.createVertexColoursBuffer(vertexColoursData, canvas);
        }
        bindBuffers(vertexNormalAttributeLocation, vertexPositionAttributeLocation, vertexColourAttributeLocation, canvas) {
          super.bindBuffers(vertexNormalAttributeLocation, vertexPositionAttributeLocation, canvas);
          this.bindVertexColoursBuffer(vertexColourAttributeLocation, canvas);
        }
        static fromNothing() {
          const vertexColoursBuffer = null, colourRendererBuffers = _buffers.default.fromNothing(_ColourRendererBuffers, vertexColoursBuffer);
          return colourRendererBuffers;
        }
      };
    }
  });

  // lib/renderer/locations/uniform.js
  var require_uniform = __commonJS({
    "lib/renderer/locations/uniform.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return UniformLocations;
        }
      });
      var _lighting = require_lighting();
      var _position = require_position();
      var UniformLocations = class {
        constructor(offsetsMatrixUniformLocation, normalsMatrixUniformLocation, positionMatrixUniformLocation, rotationsMatrixUniformLocation, projectionMatrixUniformLocation) {
          this.offsetsMatrixUniformLocation = offsetsMatrixUniformLocation;
          this.normalsMatrixUniformLocation = normalsMatrixUniformLocation;
          this.positionMatrixUniformLocation = positionMatrixUniformLocation;
          this.rotationsMatrixUniformLocation = rotationsMatrixUniformLocation;
          this.projectionMatrixUniformLocation = projectionMatrixUniformLocation;
        }
        getOffsetsMatrixUniformLocation() {
          return this.offsetsMatrixUniformLocation;
        }
        getNormalsMatrixUniformLocation() {
          return this.normalsMatrixUniformLocation;
        }
        getPositionMatrixUniformLocation() {
          return this.positionMatrixUniformLocation;
        }
        getRotationsMatrixUniformLocation() {
          return this.rotationsMatrixUniformLocation;
        }
        getProjectionMatrixUniformLocation() {
          return this.projectionMatrixUniformLocation;
        }
        static fromProgram(Class, program, canvas, ...remainingArguments) {
          const offsetsMatrixUniformLocation = canvas.getUniformLocation(program, _position.offsetsMatrixName), normalsMatrixUniformLocation = canvas.getUniformLocation(program, _lighting.normalsMatrixName), positionMatrixUniformLocation = canvas.getUniformLocation(program, _position.positionMatrixName), rotationsMatrixUniformLocation = canvas.getUniformLocation(program, _position.rotationsMatrixName), projectionMatrixUniformLocation = canvas.getUniformLocation(program, _position.projectionMatrixName), uniformLocations = new Class(offsetsMatrixUniformLocation, normalsMatrixUniformLocation, positionMatrixUniformLocation, rotationsMatrixUniformLocation, projectionMatrixUniformLocation, ...remainingArguments);
          return uniformLocations;
        }
      };
    }
  });

  // lib/renderer/locations/colour/uniform.js
  var require_uniform2 = __commonJS({
    "lib/renderer/locations/colour/uniform.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ColourUniformLocations;
        }
      });
      var _uniform = /* @__PURE__ */ _interop_require_default(require_uniform());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ColourUniformLocations = class _ColourUniformLocations extends _uniform.default {
        static fromProgram(program, canvas) {
          return _uniform.default.fromProgram(_ColourUniformLocations, program, canvas);
        }
      };
    }
  });

  // lib/renderer/locations/attribute.js
  var require_attribute = __commonJS({
    "lib/renderer/locations/attribute.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return AttributeLocations;
        }
      });
      var _lighting = require_lighting();
      var _position = require_position();
      var AttributeLocations = class {
        constructor(vertexPositionAttributeLocation, vertexNormalAttributeLocation) {
          this.vertexPositionAttributeLocation = vertexPositionAttributeLocation;
          this.vertexNormalAttributeLocation = vertexNormalAttributeLocation;
        }
        getVertexPositionAttributeLocation() {
          return this.vertexPositionAttributeLocation;
        }
        getVertexNormalAttributeLocation() {
          return this.vertexNormalAttributeLocation;
        }
        static fromProgram(Class, program, canvas, ...remainingArguments) {
          const vertexPositionAttributeLocation = canvas.getAttributeLocation(program, _position.vertexPositionAttributeName), vertexNormalAttributeLocation = canvas.getAttributeLocation(program, _lighting.vertexNormalAttributeName), attributeLocations = new Class(vertexPositionAttributeLocation, vertexNormalAttributeLocation, ...remainingArguments);
          return attributeLocations;
        }
      };
    }
  });

  // lib/renderer/locations/colour/attribute.js
  var require_attribute2 = __commonJS({
    "lib/renderer/locations/colour/attribute.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ColourAttributeLocations;
        }
      });
      var _attribute = /* @__PURE__ */ _interop_require_default(require_attribute());
      var _vertexShader = require_vertexShader();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ColourAttributeLocations = class _ColourAttributeLocations extends _attribute.default {
        constructor(vertexPositionAttributeLocation, vertexNormalAttributeLocation, vertexColourAttributeLocation) {
          super(vertexPositionAttributeLocation, vertexNormalAttributeLocation);
          this.vertexColourAttributeLocation = vertexColourAttributeLocation;
        }
        getVertexColourAttributeLocation() {
          return this.vertexColourAttributeLocation;
        }
        static fromProgram(program, canvas) {
          const vertexColourAttributeLocation = canvas.getAttributeLocation(program, _vertexShader.vertexColourAttributeName), colourAttributeLocations = _attribute.default.fromProgram(_ColourAttributeLocations, program, canvas, vertexColourAttributeLocation);
          return colourAttributeLocations;
        }
      };
    }
  });

  // lib/renderer/colour.js
  var require_colour4 = __commonJS({
    "lib/renderer/colour.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ColourRenderer;
        }
      });
      var _renderer = /* @__PURE__ */ _interop_require_wildcard(require_renderer());
      var _colour = /* @__PURE__ */ _interop_require_default(require_colour2());
      var _vertexShader = /* @__PURE__ */ _interop_require_default(require_vertexShader());
      var _fragmentShader = /* @__PURE__ */ _interop_require_default(require_fragmentShader());
      var _colour1 = /* @__PURE__ */ _interop_require_default(require_colour3());
      var _uniform = /* @__PURE__ */ _interop_require_default(require_uniform2());
      var _attribute = /* @__PURE__ */ _interop_require_default(require_attribute2());
      var _array = require_array2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      function _getRequireWildcardCache(nodeInterop) {
        if (typeof WeakMap !== "function") return null;
        var cacheBabelInterop = /* @__PURE__ */ new WeakMap();
        var cacheNodeInterop = /* @__PURE__ */ new WeakMap();
        return (_getRequireWildcardCache = function(nodeInterop2) {
          return nodeInterop2 ? cacheNodeInterop : cacheBabelInterop;
        })(nodeInterop);
      }
      function _interop_require_wildcard(obj, nodeInterop) {
        if (!nodeInterop && obj && obj.__esModule) {
          return obj;
        }
        if (obj === null || typeof obj !== "object" && typeof obj !== "function") {
          return {
            default: obj
          };
        }
        var cache = _getRequireWildcardCache(nodeInterop);
        if (cache && cache.has(obj)) {
          return cache.get(obj);
        }
        var newObj = {
          __proto__: null
        };
        var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var key in obj) {
          if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) {
              Object.defineProperty(newObj, key, desc);
            } else {
              newObj[key] = obj[key];
            }
          }
        }
        newObj.default = obj;
        if (cache) {
          cache.set(obj, newObj);
        }
        return newObj;
      }
      var ColourRenderer = class _ColourRenderer extends _renderer.default {
        getVertexColourAttributeLocation() {
          const attributeLocations = this.getAttributeLocations(), vertexColourAttributeLocation = attributeLocations.getVertexColourAttributeLocation();
          return vertexColourAttributeLocation;
        }
        createBuffers(canvas) {
          const facets = this.getFacets(), vertexIndexes = [], vertexNormals = [], vertexPositions = [], vertexColours = [];
          facets.forEach((facet, index) => {
            const colouredFacet = facet, facetVertexIndexes = facet.getVertexIndexes(index), facetVertexNormals = facet.getVertexNormals(), facetVertexPositions = facet.getVertexPositions(), colouredFacetVertexColours = colouredFacet.getVertexColours();
            (0, _array.add)(vertexIndexes, facetVertexIndexes);
            (0, _array.add)(vertexNormals, facetVertexNormals);
            (0, _array.add)(vertexPositions, facetVertexPositions);
            (0, _array.add)(vertexColours, colouredFacetVertexColours);
          });
          const rendererData = this.getRendererData();
          rendererData.addVertexIndexes(vertexIndexes);
          rendererData.addVertexNormals(vertexNormals);
          rendererData.addVertexColours(vertexColours);
          rendererData.addVertexPositions(vertexPositions);
          const rendererBuffers = this.getRendererBuffers(), vertexPositionsData = rendererData.getVertexPositionsData(), vertexNormalsData = rendererData.getVertexNormalsData(), vertexIndexesData = rendererData.getVertexIndexesData(), vertexColoursData = rendererData.getVertexColoursData();
          rendererBuffers.createBuffers(vertexPositionsData, vertexNormalsData, vertexIndexesData, vertexColoursData, canvas);
        }
        bindBuffers(canvas) {
          const rendererBuffers = this.getRendererBuffers(), vertexNormalAttributeLocation = this.getVertexNormalAttributeLocation(), vertexPositionAttributeLocation = this.getVertexPositionAttributeLocation(), vertexColourAttributeLocation = this.getVertexColourAttributeLocation();
          rendererBuffers.bindBuffers(vertexNormalAttributeLocation, vertexPositionAttributeLocation, vertexColourAttributeLocation, canvas);
        }
        render(offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix, canvas) {
          const program = this.getProgram();
          canvas.useProgram(program);
          this.bindBuffers(canvas);
          const renderer = this;
          canvas.render(renderer, offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix);
          const count = this.getCount(), start = 0, finish = count;
          canvas.drawElements(start, finish);
        }
        static fromNothing(canvas) {
          const facets = [], program = (0, _renderer.createProgram)(_vertexShader.default, _fragmentShader.default, canvas), colourRendererData = _colour.default.fromNothing(), colourRendererBuffers = _colour1.default.fromNothing(), colourUniformLocations = _uniform.default.fromProgram(program, canvas), colourAttributeLocations = _attribute.default.fromProgram(program, canvas), rendererData = colourRendererData, rendererBuffers = colourRendererBuffers, uniformLocations = colourUniformLocations, attributeLocations = colourAttributeLocations, colourRenderer = new _ColourRenderer(facets, program, rendererData, rendererBuffers, uniformLocations, attributeLocations);
          return colourRenderer;
        }
      };
    }
  });

  // lib/renderer/source/texture/vertexShader.js
  var require_vertexShader2 = __commonJS({
    "lib/renderer/source/texture/vertexShader.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get default() {
          return _default;
        },
        get textureCoordinateAttributeName() {
          return textureCoordinateAttributeName;
        }
      });
      var _lighting = /* @__PURE__ */ _interop_require_default(require_lighting());
      var _position = /* @__PURE__ */ _interop_require_default(require_position());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var textureCoordinateAttributeName = "aTextureCoordinate";
      var vertexShaderSource = new String(`
        
        attribute vec2 ${textureCoordinateAttributeName};
        
        ${_lighting.default}
      
        ${_position.default}

        varying highp vec3 vLighting;
        
        varying highp vec2 vTextureCoordinate;
        
        void main() {
          vLighting = calculateLighting();

          gl_Position = calculatePosition();
                    
          vTextureCoordinate = ${textureCoordinateAttributeName};
        }
        
      `);
      var _default = vertexShaderSource;
    }
  });

  // lib/renderer/data/texture.js
  var require_texture2 = __commonJS({
    "lib/renderer/data/texture.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TextureRendererData;
        }
      });
      var _data = /* @__PURE__ */ _interop_require_default(require_data());
      var _array = require_array2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var TextureRendererData = class _TextureRendererData extends _data.default {
        constructor(vertexPositionsData, vertexNormalsData, vertexIndexesData, vertexTextureCoordinatesData) {
          super(vertexPositionsData, vertexNormalsData, vertexIndexesData);
          this.vertexTextureCoordinatesData = vertexTextureCoordinatesData;
        }
        getVertexTextureCoordinatesData() {
          return this.vertexTextureCoordinatesData;
        }
        addVertexTextureCoordinateTuples(vertexTextureCoordinateTuples) {
          const vertexTextureCoordinatesData = (0, _array.flatten)(vertexTextureCoordinateTuples);
          (0, _array.add)(this.vertexTextureCoordinatesData, vertexTextureCoordinatesData);
        }
        static fromNothing() {
          const vertexTextureCoordinatesData = [], textureRendererData = _data.default.fromNothing(_TextureRendererData, vertexTextureCoordinatesData);
          return textureRendererData;
        }
      };
    }
  });

  // lib/renderer/source/texture/fragmentShader.js
  var require_fragmentShader2 = __commonJS({
    "lib/renderer/source/texture/fragmentShader.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get default() {
          return _default;
        },
        get samplerName() {
          return samplerName;
        }
      });
      var samplerName = "uSampler";
      var fragmentShaderSource = new String(`
        
        uniform sampler2D ${samplerName};

        varying highp vec3 vLighting;
                   
        varying highp vec2 vTextureCoordinate;
        
        void main() {
          highp vec4 texelColour = texture2D(${samplerName}, vTextureCoordinate);
          
          gl_FragColor = vec4(texelColour.rgb * vLighting, texelColour.a);  
        }
        
      `);
      var _default = fragmentShaderSource;
    }
  });

  // lib/renderer/buffers/texture.js
  var require_texture3 = __commonJS({
    "lib/renderer/buffers/texture.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TextureRendererBuffers;
        }
      });
      var _buffers = /* @__PURE__ */ _interop_require_default(require_buffers());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var textureCoordinateComponents = 2;
      var TextureRendererBuffers = class _TextureRendererBuffers extends _buffers.default {
        constructor(vertexPositionsBuffer, vertexNormalsBuffer, vertexIndexesElementBuffer, textureCoordinatesBuffer) {
          super(vertexPositionsBuffer, vertexNormalsBuffer, vertexIndexesElementBuffer);
          this.textureCoordinatesBuffer = textureCoordinatesBuffer;
        }
        createTextureCoordinatesBuffer(textureCoordinatesData, canvas) {
          this.textureCoordinatesBuffer = canvas.createBuffer(textureCoordinatesData);
        }
        bindTextureCoordinatesBuffer(textureCoordinateAttributeLocation, canvas) {
          canvas.bindBuffer(this.textureCoordinatesBuffer, textureCoordinateAttributeLocation, textureCoordinateComponents);
        }
        createBuffers(vertexPositionsData, vertexNormalsData, vertexIndexesData, textureCoordinatesData, canvas) {
          super.createBuffers(vertexPositionsData, vertexNormalsData, vertexIndexesData, canvas);
          this.createTextureCoordinatesBuffer(textureCoordinatesData, canvas);
        }
        bindBuffers(vertexNormalAttributeLocation, vertexPositionAttributeLocation, textureCoordinateAttributeLocation, canvas) {
          super.bindBuffers(vertexNormalAttributeLocation, vertexPositionAttributeLocation, canvas);
          this.bindTextureCoordinatesBuffer(textureCoordinateAttributeLocation, canvas);
        }
        static fromNothing() {
          const textureCoordinatesBuffer = null, textureRendererBuffers = _buffers.default.fromNothing(_TextureRendererBuffers, textureCoordinatesBuffer);
          return textureRendererBuffers;
        }
      };
    }
  });

  // lib/renderer/locations/texture/uniform.js
  var require_uniform3 = __commonJS({
    "lib/renderer/locations/texture/uniform.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TextureUniformLocations;
        }
      });
      var _uniform = /* @__PURE__ */ _interop_require_default(require_uniform());
      var _fragmentShader = require_fragmentShader2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var TextureUniformLocations = class _TextureUniformLocations extends _uniform.default {
        constructor(offsetsMatrixUniformLocation, normalsMatrixUniformLocation, positionMatrixUniformLocation, rotationsMatrixUniformLocation, projectionMatrixUniformLocation, samplerUniformLocation) {
          super(offsetsMatrixUniformLocation, normalsMatrixUniformLocation, positionMatrixUniformLocation, rotationsMatrixUniformLocation, projectionMatrixUniformLocation);
          this.samplerUniformLocation = samplerUniformLocation;
        }
        getSamplerUniformLocation() {
          return this.samplerUniformLocation;
        }
        static fromProgram(program, canvas) {
          const samplerUniformLocation = canvas.getUniformLocation(program, _fragmentShader.samplerName), textureUniformLocations = _uniform.default.fromProgram(_TextureUniformLocations, program, canvas, samplerUniformLocation);
          return textureUniformLocations;
        }
      };
    }
  });

  // lib/renderer/locations/texture/attribute.js
  var require_attribute3 = __commonJS({
    "lib/renderer/locations/texture/attribute.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TextureAttributeLocations;
        }
      });
      var _attribute = /* @__PURE__ */ _interop_require_default(require_attribute());
      var _vertexShader = require_vertexShader2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var TextureAttributeLocations = class _TextureAttributeLocations extends _attribute.default {
        constructor(vertexPositionAttributeLocation, vertexNormalAttributeLocation, textureCoordinateAttributeLocation) {
          super(vertexPositionAttributeLocation, vertexNormalAttributeLocation);
          this.textureCoordinateAttributeLocation = textureCoordinateAttributeLocation;
        }
        getTextureCoordinateAttributeLocation() {
          return this.textureCoordinateAttributeLocation;
        }
        static fromProgram(program, canvas) {
          const textureCoordinateAttributeLocation = canvas.getAttributeLocation(program, _vertexShader.textureCoordinateAttributeName), textureAttributeLocations = _attribute.default.fromProgram(_TextureAttributeLocations, program, canvas, textureCoordinateAttributeLocation);
          return textureAttributeLocations;
        }
      };
    }
  });

  // lib/renderer/texture.js
  var require_texture4 = __commonJS({
    "lib/renderer/texture.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TextureRenderer;
        }
      });
      var _renderer = /* @__PURE__ */ _interop_require_wildcard(require_renderer());
      var _vertexShader = /* @__PURE__ */ _interop_require_default(require_vertexShader2());
      var _texture = /* @__PURE__ */ _interop_require_default(require_texture2());
      var _fragmentShader = /* @__PURE__ */ _interop_require_default(require_fragmentShader2());
      var _texture1 = /* @__PURE__ */ _interop_require_default(require_texture3());
      var _uniform = /* @__PURE__ */ _interop_require_default(require_uniform3());
      var _attribute = /* @__PURE__ */ _interop_require_default(require_attribute3());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      function _getRequireWildcardCache(nodeInterop) {
        if (typeof WeakMap !== "function") return null;
        var cacheBabelInterop = /* @__PURE__ */ new WeakMap();
        var cacheNodeInterop = /* @__PURE__ */ new WeakMap();
        return (_getRequireWildcardCache = function(nodeInterop2) {
          return nodeInterop2 ? cacheNodeInterop : cacheBabelInterop;
        })(nodeInterop);
      }
      function _interop_require_wildcard(obj, nodeInterop) {
        if (!nodeInterop && obj && obj.__esModule) {
          return obj;
        }
        if (obj === null || typeof obj !== "object" && typeof obj !== "function") {
          return {
            default: obj
          };
        }
        var cache = _getRequireWildcardCache(nodeInterop);
        if (cache && cache.has(obj)) {
          return cache.get(obj);
        }
        var newObj = {
          __proto__: null
        };
        var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
        for (var key in obj) {
          if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) {
              Object.defineProperty(newObj, key, desc);
            } else {
              newObj[key] = obj[key];
            }
          }
        }
        newObj.default = obj;
        if (cache) {
          cache.set(obj, newObj);
        }
        return newObj;
      }
      var TextureRenderer = class extends _renderer.default {
        getTextureCoordinateAttributeLocation() {
          const attributeLocations = this.getAttributeLocations(), textureCoordinateAttributeLocation = attributeLocations.getTextureCoordinateAttributeLocation();
          return textureCoordinateAttributeLocation;
        }
        createBuffers(canvas) {
          const rendererData = this.getRendererData(), rendererBuffers = this.getRendererBuffers(), vertexPositionsData = rendererData.getVertexPositionsData(), vertexNormalsData = rendererData.getVertexNormalsData(), vertexIndexesData = rendererData.getVertexIndexesData(), vertexTextureCoordinatesData = rendererData.getVertexTextureCoordinatesData();
          rendererBuffers.createBuffers(vertexPositionsData, vertexNormalsData, vertexIndexesData, vertexTextureCoordinatesData, canvas);
        }
        bindBuffers(canvas) {
          const rendererBuffers = this.getRendererBuffers(), vertexNormalAttributeLocation = this.getVertexNormalAttributeLocation(), vertexPositionAttributeLocation = this.getVertexPositionAttributeLocation(), textureCoordinateAttributeLocation = this.getTextureCoordinateAttributeLocation();
          rendererBuffers.bindBuffers(vertexNormalAttributeLocation, vertexPositionAttributeLocation, textureCoordinateAttributeLocation, canvas);
        }
        useTexture(index, canvas) {
          const uniformLocations = this.getUniformLocations(), samplerUniformLocation = uniformLocations.getSamplerUniformLocation(), samplerUniformLocationIntegerValue = index;
          canvas.setUniformLocationIntegerValue(samplerUniformLocation, samplerUniformLocationIntegerValue);
        }
        static fromNothing(Class, canvas, ...remainingArguments) {
          const facets = [], program = (0, _renderer.createProgram)(_vertexShader.default, _fragmentShader.default, canvas), textureRendererData = _texture.default.fromNothing(), textureRendererBuffers = _texture1.default.fromNothing(), textureUniformLocations = _uniform.default.fromProgram(program, canvas), textureAttributeLocations = _attribute.default.fromProgram(program, canvas), rendererData = textureRendererData, rendererBuffers = textureRendererBuffers, uniformLocations = textureUniformLocations, attributeLocations = textureAttributeLocations, textureRenderer = new Class(facets, program, rendererData, rendererBuffers, uniformLocations, attributeLocations, ...remainingArguments);
          canvas.enableAnisotropicFiltering();
          return textureRenderer;
        }
      };
    }
  });

  // lib/renderer/texture/images.js
  var require_images = __commonJS({
    "lib/renderer/texture/images.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ImagesTextureRenderer;
        }
      });
      var _texture = /* @__PURE__ */ _interop_require_default(require_texture4());
      var _array = require_array2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ImagesTextureRenderer = class _ImagesTextureRenderer extends _texture.default {
        constructor(facets, program, rendererData, rendererBuffers, uniformLocations, attributeLocations, imageNames, facetsMap, offsets) {
          super(facets, program, rendererData, rendererBuffers, uniformLocations, attributeLocations);
          this.imageNames = imageNames;
          this.facetsMap = facetsMap;
          this.offsets = offsets;
        }
        addFacets(facets) {
          const texturedFacets = facets, texturedFacetsLength = texturedFacets.length;
          if (texturedFacetsLength > 0) {
            const firstTexturedFacet = (0, _array.first)(texturedFacets), texturedFacet = firstTexturedFacet, imageName = texturedFacet.getImageName(), facets2 = this.facetsMap[imageName];
            (0, _array.add)(facets2, texturedFacets);
          }
        }
        createBuffers(canvas) {
          const vertexIndexes = [], vertexNormals = [], vertexPositions = [], vertexTextureCoordinateTuples = [];
          let index = 0;
          this.imageNames.forEach((imageName) => {
            const facets = this.facetsMap[imageName];
            facets.forEach((facet) => {
              const texturedFacet = facet, facetVertexIndexes = facet.getVertexIndexes(index), facetVertexNormals = facet.getVertexNormals(), facetVertexPositions = facet.getVertexPositions(), texturedFacetTextureCoordinateTuples = texturedFacet.getTextureCoordinateTuples(), texturedFacetVertexTextureCoordinateTuples = texturedFacetTextureCoordinateTuples;
              (0, _array.add)(vertexIndexes, facetVertexIndexes);
              (0, _array.add)(vertexNormals, facetVertexNormals);
              (0, _array.add)(vertexPositions, facetVertexPositions);
              (0, _array.add)(vertexTextureCoordinateTuples, texturedFacetVertexTextureCoordinateTuples);
              index++;
            });
            const offset = index * 3;
            this.offsets.push(offset);
          });
          const rendererData = this.getRendererData();
          rendererData.addVertexIndexes(vertexIndexes);
          rendererData.addVertexNormals(vertexNormals);
          rendererData.addVertexPositions(vertexPositions);
          rendererData.addVertexTextureCoordinateTuples(vertexTextureCoordinateTuples);
          super.createBuffers(canvas);
        }
        render(offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix, canvas) {
          const program = this.getProgram();
          canvas.useProgram(program);
          this.bindBuffers(canvas);
          const renderer = this;
          canvas.render(renderer, offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix);
          let start, finish = 0;
          this.offsets.forEach((offset, index) => {
            start = finish;
            finish = offset;
            this.useTexture(index, canvas);
            canvas.drawElements(start, finish);
          });
        }
        static fromImagesImageNamesAndImageTiling(images, imageNames, imageTiling, canvas) {
          const offsets = [], facetsMap = {};
          images.forEach((image, index) => {
            const facets = [], repeat = imageTiling, imageName = imageNames[index];
            facetsMap[imageName] = facets;
            canvas.createTexture(image, index, repeat);
          });
          const imagesTextureRenderer = _texture.default.fromNothing(_ImagesTextureRenderer, canvas, imageNames, facetsMap, offsets);
          return imagesTextureRenderer;
        }
      };
    }
  });

  // lib/renderer/texture/imageMap.js
  var require_imageMap = __commonJS({
    "lib/renderer/texture/imageMap.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ImageMapTextureRenderer;
        }
      });
      var _texture = /* @__PURE__ */ _interop_require_default(require_texture4());
      var _array = require_array2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ImageMapTextureRenderer = class _ImageMapTextureRenderer extends _texture.default {
        constructor(facets, program, rendererData, rendererBuffers, uniformLocations, attributeLocations, imageMapJSON) {
          super(facets, program, rendererData, rendererBuffers, uniformLocations, attributeLocations);
          this.imageMapJSON = imageMapJSON;
        }
        createBuffers(canvas) {
          const facets = this.getFacets(), vertexIndexes = [], vertexNormals = [], vertexPositions = [], vertexTextureCoordinateTuples = [];
          facets.forEach((facet, index) => {
            const texturedFacet = facet, facetVertexIndexes = facet.getVertexIndexes(index), facetVertexNormals = facet.getVertexNormals(), facetVertexPositions = facet.getVertexPositions(), mappedTextureCoordinateTuples = texturedFacet.getMappedTextureCoordinateTuples(this.imageMapJSON), texturedFacetVertexTextureCoordinateTuples = mappedTextureCoordinateTuples;
            (0, _array.add)(vertexIndexes, facetVertexIndexes);
            (0, _array.add)(vertexNormals, facetVertexNormals);
            (0, _array.add)(vertexPositions, facetVertexPositions);
            (0, _array.add)(vertexTextureCoordinateTuples, texturedFacetVertexTextureCoordinateTuples);
          });
          const rendererData = this.getRendererData();
          rendererData.addVertexIndexes(vertexIndexes);
          rendererData.addVertexNormals(vertexNormals);
          rendererData.addVertexPositions(vertexPositions);
          rendererData.addVertexTextureCoordinateTuples(vertexTextureCoordinateTuples);
          super.createBuffers(canvas);
        }
        bindBuffers(canvas) {
          const rendererBuffers = this.getRendererBuffers(), vertexNormalAttributeLocation = this.getVertexNormalAttributeLocation(), vertexPositionAttributeLocation = this.getVertexPositionAttributeLocation(), textureCoordinateAttributeLocation = this.getTextureCoordinateAttributeLocation();
          rendererBuffers.bindBuffers(vertexNormalAttributeLocation, vertexPositionAttributeLocation, textureCoordinateAttributeLocation, canvas);
        }
        useTexture(index, canvas) {
          const uniformLocations = this.getUniformLocations(), samplerUniformLocation = uniformLocations.getSamplerUniformLocation(), samplerUniformLocationIntegerValue = index;
          canvas.setUniformLocationIntegerValue(samplerUniformLocation, samplerUniformLocationIntegerValue);
        }
        render(offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix, canvas) {
          const program = this.getProgram();
          canvas.useProgram(program);
          this.bindBuffers(canvas);
          const renderer = this;
          canvas.render(renderer, offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix);
          const rendererData = this.getRendererData(), count = rendererData.getCount(), index = 0, start = 0, finish = count;
          this.useTexture(index, canvas);
          canvas.drawElements(start, finish);
        }
        static fromImageMapAndImageMapJSON(imageMap, imageMapJSON, canvas) {
          const image = imageMap, index = 0, repeat = false;
          canvas.createTexture(image, index, repeat);
          const imageMapTextureRenderer = _texture.default.fromNothing(_ImageMapTextureRenderer, canvas, imageMapJSON);
          return imageMapTextureRenderer;
        }
      };
    }
  });

  // lib/element/part.js
  var require_part = __commonJS({
    "lib/element/part.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Part;
        }
      });
      var _mask = /* @__PURE__ */ _interop_require_default(require_mask());
      var _element = /* @__PURE__ */ _interop_require_default(require_element());
      var _colour = /* @__PURE__ */ _interop_require_default(require_colour4());
      var _images = /* @__PURE__ */ _interop_require_default(require_images());
      var _imageMap = /* @__PURE__ */ _interop_require_default(require_imageMap());
      var _element1 = require_element2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Part = class _Part extends _element.default {
        constructor(images, imageMap, imageNames, imageTiling, imageMapJSON, colourRenderer, textureRenderer) {
          super();
          this.images = images;
          this.imageMap = imageMap;
          this.imageNames = imageNames;
          this.imageTiling = imageTiling;
          this.imageMapJSON = imageMapJSON;
          this.colourRenderer = colourRenderer;
          this.textureRenderer = textureRenderer;
        }
        initialise(canvas, marginOfError) {
          const colourRenderer = _colour.default.fromNothing(canvas), childElements = this.getChildElements(), masks = (0, _element1.elementsFromChildElements)(childElements, _mask.default);
          let textureRenderer = null;
          if (this.images !== null) {
            const imagesTextureRenderer = _images.default.fromImagesImageNamesAndImageTiling(this.images, this.imageNames, this.imageTiling, canvas);
            textureRenderer = imagesTextureRenderer;
          }
          if (this.imageMap !== null) {
            const imageMapTextureRenderer = _imageMap.default.fromImageMapAndImageMapJSON(this.imageMap, this.imageMapJSON, canvas);
            textureRenderer = imageMapTextureRenderer;
          }
          childElements.forEach((childElement) => {
            childElement.createFacets(marginOfError);
          });
          childElements.forEach((childElement) => {
            childElement.maskFacets(masks, marginOfError);
          });
          childElements.forEach((childElement) => {
            childElement.addFacets(colourRenderer, textureRenderer);
          });
          if (colourRenderer !== null) {
            colourRenderer.createBuffers(canvas);
          }
          if (textureRenderer !== null) {
            textureRenderer.createBuffers(canvas);
          }
          this.colourRenderer = colourRenderer;
          this.textureRenderer = textureRenderer;
        }
        render(offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix, canvas) {
          this.colourRenderer && this.colourRenderer.render(offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix, canvas);
          this.textureRenderer && this.textureRenderer.render(offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix, canvas);
        }
        static fromProperties(properties) {
          const { images = null, imageMap = null, imageNames = null, imageTiling = false, imageMapJSON = null } = properties, colourRenderer = null, textureRenderer = null, part = _element.default.fromProperties(_Part, properties, images, imageMap, imageNames, imageTiling, imageMapJSON, colourRenderer, textureRenderer);
          return part;
        }
      };
    }
  });

  // lib/element/camera.js
  var require_camera = __commonJS({
    "lib/element/camera.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Camera;
        }
      });
      var _element = /* @__PURE__ */ _interop_require_default(require_element());
      var _constants = require_constants();
      var _defaults = require_defaults();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Camera = class extends _element.default {
        constructor(zFar, zNear, fieldOfView) {
          super();
          this.zFar = zFar;
          this.zNear = zNear;
          this.fieldOfView = fieldOfView;
        }
        getZFar() {
          return this.zFar;
        }
        getZNear() {
          return this.zNear;
        }
        getFieldOfView() {
          return this.fieldOfView;
        }
        static fromProperties(Class, properties, ...remainingArguments) {
          let { fieldOfView = _defaults.DEFAULT_FIELD_OF_VIEW } = properties;
          fieldOfView *= _constants.DEGREES_TO_RADIANS_MULTIPLIER;
          const { zFar = _defaults.DEFAULT_Z_FAR, zNear = _defaults.DEFAULT_Z_NEAR } = properties, camera = _element.default.fromProperties(Class, properties, zFar, zNear, fieldOfView, ...remainingArguments);
          return camera;
        }
      };
    }
  });

  // lib/eventTypes.js
  var require_eventTypes = __commonJS({
    "lib/eventTypes.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get KEYDOWN_EVENT_TYPE() {
          return KEYDOWN_EVENT_TYPE;
        },
        get KEYUP_EVENT_TYPE() {
          return KEYUP_EVENT_TYPE;
        },
        get MOUSEDOWN_EVENT_TYPE() {
          return MOUSEDOWN_EVENT_TYPE;
        },
        get MOUSEMOVE_EVENT_TYPE() {
          return MOUSEMOVE_EVENT_TYPE;
        },
        get MOUSEUP_EVENT_TYPE() {
          return MOUSEUP_EVENT_TYPE;
        },
        get WHEEL_EVENT_TYPE() {
          return WHEEL_EVENT_TYPE;
        }
      });
      var WHEEL_EVENT_TYPE = "wheel";
      var KEYUP_EVENT_TYPE = "keyup";
      var KEYDOWN_EVENT_TYPE = "keydown";
      var MOUSEUP_EVENT_TYPE = "mouseup";
      var MOUSEDOWN_EVENT_TYPE = "mousedown";
      var MOUSEMOVE_EVENT_TYPE = "mousemove";
    }
  });

  // lib/miscellaneous/keyEvents.js
  var require_keyEvents = __commonJS({
    "lib/miscellaneous/keyEvents.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return KeyEvents;
        }
      });
      var _necessary = require_browser();
      var _eventTypes = require_eventTypes();
      var { ESCAPE_KEY_CODE, SHIFT_KEY_CODE } = _necessary.keyCodes;
      var KeyEvents = class _KeyEvents {
        constructor(handlers, shiftKeyDown) {
          this.handlers = handlers;
          this.shiftKeyDown = shiftKeyDown;
        }
        getHandlers() {
          return this.handlers;
        }
        isShiftKeyDown() {
          return this.shiftKeyDown;
        }
        keyUpEventListener = (event) => {
          const { keyCode } = event;
          if (keyCode === SHIFT_KEY_CODE) {
            this.shiftKeyDown = false;
            this.handlers.forEach((handler) => {
              handler(this.shiftKeyDown);
            });
          }
        };
        keyDownEventListener = (event) => {
          const { keyCode } = event;
          if (keyCode === SHIFT_KEY_CODE) {
            this.shiftKeyDown = true;
            this.handlers.forEach((handler) => {
              handler(this.shiftKeyDown);
            });
          }
        };
        addShiftKeyHandler(shiftKeyHandler) {
          const handler = shiftKeyHandler;
          this.handlers.push(handler);
        }
        addEscapeKeyDownHandler(escapeKeyDownHandler) {
          const documentDOMElement = document.documentElement;
          documentDOMElement.addEventListener(_eventTypes.KEYDOWN_EVENT_TYPE, (event) => {
            const { keyCode } = event;
            if (keyCode === ESCAPE_KEY_CODE) {
              escapeKeyDownHandler();
            }
          });
        }
        initialise() {
          const documentDOMElement = document.documentElement;
          documentDOMElement.addEventListener(_eventTypes.KEYUP_EVENT_TYPE, this.keyUpEventListener);
          documentDOMElement.addEventListener(_eventTypes.KEYDOWN_EVENT_TYPE, this.keyDownEventListener);
        }
        static fromNothing() {
          const handlers = [], shiftKeyDown = false, keyEvents = new _KeyEvents(handlers, shiftKeyDown);
          return keyEvents;
        }
      };
    }
  });

  // lib/miscellaneous/mouseEvents.js
  var require_mouseEvents = __commonJS({
    "lib/miscellaneous/mouseEvents.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return MouseEvents;
        }
      });
      var _eventTypes = require_eventTypes();
      var MouseEvents = class _MouseEvents {
        constructor(handlersMap, mouseDown) {
          this.handlersMap = handlersMap;
          this.mouseDown = mouseDown;
        }
        wheelEventListener = (event) => {
          const handlers = this.handlersMap[_eventTypes.WHEEL_EVENT_TYPE], mouseWheelDelta = mouseWheelDeltaFromEvent(event);
          handlers.forEach((handler) => {
            handler(mouseWheelDelta);
          });
          event.preventDefault();
        };
        mouseEventListener = (event, eventType) => {
          const handlers = this.handlersMap[eventType], mouseCoordinates = mouseCoordinatesFromEvent(event);
          handlers.forEach((handler) => {
            handler(mouseCoordinates, this.mouseDown);
          });
          event.preventDefault();
        };
        mouseUpEventListener = (event) => {
          this.mouseDown = false;
          this.mouseEventListener(event, _eventTypes.MOUSEUP_EVENT_TYPE);
        };
        mouseDownEventListener = (event) => {
          this.mouseDown = true;
          this.mouseEventListener(event, _eventTypes.MOUSEDOWN_EVENT_TYPE);
        };
        mouseMoveEventListener = (event) => {
          this.mouseEventListener(event, _eventTypes.MOUSEMOVE_EVENT_TYPE);
        };
        addMouseUpHandler(mouseUpHandler) {
          const mouseUpHandlers = this.handlersMap[_eventTypes.MOUSEUP_EVENT_TYPE];
          mouseUpHandlers.push(mouseUpHandler);
        }
        addMouseDownHandler(mouseDownHandler) {
          const mouseDownHandlers = this.handlersMap[_eventTypes.MOUSEDOWN_EVENT_TYPE];
          mouseDownHandlers.push(mouseDownHandler);
        }
        addMouseMoveHandler(mouseMoveHandler) {
          const mouseMoveHandlers = this.handlersMap[_eventTypes.MOUSEMOVE_EVENT_TYPE];
          mouseMoveHandlers.push(mouseMoveHandler);
        }
        addMouseWheelHandler(mouseWheelHandler) {
          const mouseWheelHandlers = this.handlersMap[_eventTypes.WHEEL_EVENT_TYPE];
          mouseWheelHandlers.push(mouseWheelHandler);
        }
        initialise(canvas) {
          const canvasDOMElement = canvas.getDOMElement();
          this.handlersMap[_eventTypes.WHEEL_EVENT_TYPE] = [];
          this.handlersMap[_eventTypes.MOUSEUP_EVENT_TYPE] = [];
          this.handlersMap[_eventTypes.MOUSEDOWN_EVENT_TYPE] = [];
          this.handlersMap[_eventTypes.MOUSEMOVE_EVENT_TYPE] = [];
          canvasDOMElement.addEventListener(_eventTypes.WHEEL_EVENT_TYPE, this.wheelEventListener);
          canvasDOMElement.addEventListener(_eventTypes.MOUSEUP_EVENT_TYPE, this.mouseUpEventListener);
          canvasDOMElement.addEventListener(_eventTypes.MOUSEDOWN_EVENT_TYPE, this.mouseDownEventListener);
          canvasDOMElement.addEventListener(_eventTypes.MOUSEMOVE_EVENT_TYPE, this.mouseMoveEventListener);
        }
        static fromNothing() {
          const handlersMap = {}, mouseDown = false, mouseEvents = new _MouseEvents(handlersMap, mouseDown);
          return mouseEvents;
        }
      };
      function mouseWheelDeltaFromEvent(event) {
        const { wheelDelta } = event, mouseWheelDelta = Math.max(-1, Math.min(1, wheelDelta));
        return mouseWheelDelta;
      }
      function mouseCoordinatesFromEvent(event) {
        const { target, clientX, clientY } = event, canvasDOMElement = target, boundingClientRect = canvasDOMElement.getBoundingClientRect(), { top, left } = boundingClientRect, mouseCoordinates = [
          clientX - left,
          top - clientY
        ];
        return mouseCoordinates;
      }
    }
  });

  // lib/miscellaneous/userInput.js
  var require_userInput = __commonJS({
    "lib/miscellaneous/userInput.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return UserInput;
        }
      });
      var _keyEvents = /* @__PURE__ */ _interop_require_default(require_keyEvents());
      var _mouseEvents = /* @__PURE__ */ _interop_require_default(require_mouseEvents());
      var _vector = require_vector();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var UserInput = class _UserInput {
        constructor(handlers, keyEvents, mouseEvents, mouseCoordinates, previousMouseCoordinates) {
          this.handlers = handlers;
          this.keyEvents = keyEvents;
          this.mouseEvents = mouseEvents;
          this.mouseCoordinates = mouseCoordinates;
          this.previousMouseCoordinates = previousMouseCoordinates;
        }
        mouseMoveHandler(mouseCoordinates, mouseDown, canvas) {
          this.previousMouseCoordinates = this.mouseCoordinates;
          this.mouseCoordinates = mouseCoordinates;
          if (this.previousMouseCoordinates === null) {
            return;
          }
          if (mouseDown) {
            const mouseWheelDelta = 0, shiftKeyDown = this.keyEvents.isShiftKeyDown(), relativeMouseCoordinates = (0, _vector.subtract2)(this.mouseCoordinates, this.previousMouseCoordinates);
            this.handlers.forEach((handler) => {
              handler(relativeMouseCoordinates, mouseWheelDelta, shiftKeyDown);
            });
          }
        }
        mouseWheelHandler(mouseWheelDelta, canvas) {
          const shiftKeyDown = this.keyEvents.isShiftKeyDown(), relativeMouseCoordinates = (0, _vector.zero2)();
          this.handlers.forEach((handler) => {
            handler(relativeMouseCoordinates, mouseWheelDelta, shiftKeyDown);
          });
        }
        addUserInputHandler(userInputHandler) {
          const handler = userInputHandler;
          this.handlers.push(handler);
        }
        addEscapeKeyDownHandler(escapeKeyDownHandler) {
          this.keyEvents.addEscapeKeyDownHandler(escapeKeyDownHandler);
        }
        initialise(canvas) {
          const mouseMoveHandler = this.mouseMoveHandler.bind(this), mouseWheelHandler = this.mouseWheelHandler.bind(this);
          this.keyEvents.initialise();
          this.mouseEvents.initialise(canvas);
          this.mouseEvents.addMouseMoveHandler(mouseMoveHandler);
          this.mouseEvents.addMouseWheelHandler(mouseWheelHandler);
        }
        static fromNothing() {
          const handlers = [], keyEvents = _keyEvents.default.fromNothing(), mouseEvents = _mouseEvents.default.fromNothing(), mouseCoordinates = null, previousMouseCoordinates = null, userInput = new _UserInput(handlers, keyEvents, mouseEvents, mouseCoordinates, previousMouseCoordinates);
          return userInput;
        }
      };
    }
  });

  // lib/element/scene.js
  var require_scene = __commonJS({
    "lib/element/scene.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Scene;
        }
      });
      var _part = /* @__PURE__ */ _interop_require_default(require_part());
      var _camera = /* @__PURE__ */ _interop_require_default(require_camera());
      var _element = /* @__PURE__ */ _interop_require_default(require_element());
      var _userInput = /* @__PURE__ */ _interop_require_default(require_userInput());
      var _vector = require_vector();
      var _defaults = require_defaults();
      var _element1 = require_element2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Scene = class _Scene extends _element.default {
        constructor(parts, camera, canvas, colour) {
          super();
          this.parts = parts;
          this.camera = camera;
          this.canvas = canvas;
          this.colour = colour;
        }
        getParts() {
          return this.parts;
        }
        getCamera() {
          return this.camera;
        }
        getCanvas() {
          return this.canvas;
        }
        getColour() {
          return this.colour;
        }
        escapeKeyDownHandler = () => {
          this.camera.reset();
          this.windowResizeHandler();
        };
        windowResizeHandler = () => {
          const clientWidth = this.canvas.getClientWidth(), clientHeight = this.canvas.getClientHeight(), width = clientWidth, height = clientHeight;
          this.canvas.resize(width, height);
          const relativeMouseCoordinates = (0, _vector.zero2)(), mouseWheelDelta = 0, shiftKeyDown = false;
          this.userInputHandler(relativeMouseCoordinates, mouseWheelDelta, shiftKeyDown);
        };
        userInputHandler = (relativeMouseCoordinates, mouseWheelDelta, shiftKeyDown) => {
          const render = this.render.bind(this);
          this.camera.update(relativeMouseCoordinates, mouseWheelDelta, shiftKeyDown, this.canvas, render);
        };
        initialise(canvas, marginOfError) {
          const userInput = _userInput.default.fromNothing();
          this.parts.forEach((part) => {
            part.initialise(canvas, marginOfError);
          });
          userInput.initialise(canvas);
          userInput.addUserInputHandler(this.userInputHandler);
          userInput.addEscapeKeyDownHandler(this.escapeKeyDownHandler);
          window.onresize = this.windowResizeHandler;
          this.windowResizeHandler();
        }
        render(offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix) {
          this.canvas.clear(this.colour);
          this.parts.forEach((part) => {
            part.render(offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix, this.canvas);
          });
        }
        static fromProperties(properties) {
          const { canvas, childElements, backgroundColour = _defaults.DEFAULT_BACKGROUND_COLOUR } = properties, parts = (0, _element1.elementsFromChildElements)(childElements, _part.default), camera = (0, _element1.elementFromChildElements)(childElements, _camera.default), colour = backgroundColour, scene = _element.default.fromProperties(_Scene, properties, parts, camera, canvas, colour), marginOfError = _defaults.DEFAULT_MARGIN_OF_ERROR;
          scene.initialise(canvas, marginOfError);
          return scene;
        }
      };
    }
  });

  // lib/utilities/offsets.js
  var require_offsets = __commonJS({
    "lib/utilities/offsets.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "relativeOffsetsFromAnglesAndDirections", {
        enumerable: true,
        get: function() {
          return relativeOffsetsFromAnglesAndDirections;
        }
      });
      var _matrix = require_matrix2();
      var _vector = require_vector();
      function relativeOffsetsFromAnglesAndDirections(angles, directions) {
        angles = (0, _vector.reflect3)(angles);
        const reverseOrder = true, rotationsMatrix = (0, _matrix.rotationsMatrixFromAngles)(angles, reverseOrder);
        let relativeOffsets = (0, _vector.transform4)(directions, rotationsMatrix);
        relativeOffsets = (0, _vector.truncate4)(relativeOffsets);
        return relativeOffsets;
      }
    }
  });

  // lib/miscellaneous/pan.js
  var require_pan = __commonJS({
    "lib/miscellaneous/pan.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Pan;
        }
      });
      var _vector = require_vector();
      var _offsets = require_offsets();
      var _constants = require_constants();
      var Pan = class _Pan {
        constructor(offsets, mouseWheelDeltaMultiplier, relativeMouseCoordinatesMultiplier) {
          this.offsets = offsets;
          this.mouseWheelDeltaMultiplier = mouseWheelDeltaMultiplier;
          this.relativeMouseCoordinatesMultiplier = relativeMouseCoordinatesMultiplier;
        }
        getOffsets() {
          return this.offsets;
        }
        getDeltaMultiplier() {
          return this.mouseWheelDeltaMultiplier;
        }
        getRelativeMouseCoordinatesMultiplier() {
          return this.relativeMouseCoordinatesMultiplier;
        }
        updateOffsets(relativeMouseCoordinates, mouseWheelDelta, angles) {
          mouseWheelDelta = mouseWheelDelta * this.mouseWheelDeltaMultiplier;
          relativeMouseCoordinates = (0, _vector.scale2)(relativeMouseCoordinates, this.relativeMouseCoordinatesMultiplier);
          const scaledReflectedRelativeMouseCoordinates = (0, _vector.reflect2)((0, _vector.scale2)(relativeMouseCoordinates, 1)), directions = [
            ...scaledReflectedRelativeMouseCoordinates,
            mouseWheelDelta,
            0
          ], relativeOffsets = (0, _offsets.relativeOffsetsFromAnglesAndDirections)(angles, directions, 1);
          this.offsets = (0, _vector.add3)(this.offsets, relativeOffsets);
        }
        static fromInitialOffsetsMouseSensitivityAndMouseWheelSensitivity(initialOffsets, mouseSensitivity, mouseWheelSensitivity) {
          const offsets = initialOffsets, mouseWheelDeltaMultiplier = _constants.MOUSE_WHEEL_DELTA_MULTIPLIER * mouseWheelSensitivity, relativeMouseCoordinatesMultiplier = _constants.RELATIVE_MOUSE_COORDINATES_MULTIPLIER * mouseSensitivity, pan = new _Pan(offsets, mouseWheelDeltaMultiplier, relativeMouseCoordinatesMultiplier);
          return pan;
        }
      };
    }
  });

  // lib/miscellaneous/tilt.js
  var require_tilt = __commonJS({
    "lib/miscellaneous/tilt.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Tilt;
        }
      });
      var _constants = require_constants();
      var _vector = require_vector();
      var Tilt = class _Tilt {
        constructor(angles, clockwise) {
          this.angles = angles;
          this.clockwise = clockwise;
        }
        getAngles() {
          return this.angles;
        }
        isClockwise() {
          return this.clockwise;
        }
        updateAngles(relativeMouseCoordinates) {
          relativeMouseCoordinates = (0, _vector.scale2)(relativeMouseCoordinates, _constants.ANGLES_MULTIPLIER);
          const multiplier = this.clockwise ? 1 : -1, matrix = [
            0,
            +multiplier,
            0,
            -multiplier,
            0,
            0,
            0,
            0,
            0
          ], relativeAngles = (0, _vector.transform3)([
            ...relativeMouseCoordinates,
            0
          ], matrix);
          this.angles = (0, _vector.add3)(this.angles, relativeAngles);
        }
        static fromInitialAngles(initialAngles) {
          const angles = [
            ...initialAngles,
            0
          ], clockwise = false, tilt = new _Tilt(angles, clockwise);
          return tilt;
        }
        static fromInitialAnglesAndClockwise(initialAngles, clockwise) {
          const angles = [
            ...initialAngles,
            0
          ], tilt = new _Tilt(angles, clockwise);
          return tilt;
        }
      };
    }
  });

  // lib/utilities/localStorage.js
  var require_localStorage = __commonJS({
    "lib/utilities/localStorage.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get getJSON() {
          return getJSON;
        },
        get removeJSON() {
          return removeJSON;
        },
        get setJSON() {
          return setJSON;
        }
      });
      function getJSON(key) {
        let json = null;
        const value = get(key);
        if (value !== null) {
          const jsonString = value;
          json = JSON.parse(jsonString);
        }
        return json;
      }
      function setJSON(key, json) {
        const jsonString = JSON.stringify(json), value = jsonString;
        set(key, value);
      }
      function removeJSON(key) {
        remove(key);
      }
      function get(kay) {
        const value = localStorage.getItem(kay) || null;
        return value;
      }
      function set(kay, value) {
        localStorage.setItem(kay, value);
      }
      function remove(key) {
        localStorage.removeItem(key);
      }
    }
  });

  // lib/element/camera/gaming.js
  var require_gaming = __commonJS({
    "lib/element/camera/gaming.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return GamingCamera;
        }
      });
      var _pan = /* @__PURE__ */ _interop_require_default(require_pan());
      var _tilt = /* @__PURE__ */ _interop_require_default(require_tilt());
      var _camera = /* @__PURE__ */ _interop_require_default(require_camera());
      var _vector = require_vector();
      var _localStorage = require_localStorage();
      var _constants = require_constants();
      var _defaults = require_defaults();
      var _matrix = require_matrix2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var GamingCamera = class _GamingCamera extends _camera.default {
        constructor(zFar, zNear, fieldOfView, pan, tilt, persist) {
          super(zFar, zNear, fieldOfView);
          this.pan = pan;
          this.tilt = tilt;
          this.persist = persist;
        }
        getPan() {
          return this.pan;
        }
        getTilt() {
          return this.tilt;
        }
        doesPersist() {
          return this.persist;
        }
        reset() {
          const key = _constants.GAMING_CAMERA;
          (0, _localStorage.removeJSON)(key);
          this.pan = panFromProperties(this.properties);
          this.tilt = tiltFromProperties(this.properties);
        }
        update(relativeMouseCoordinates, mouseWheelDelta, shiftKeyDown, canvas, render) {
          const mouseWheelMoved = mouseWheelDelta !== 0;
          if (false) {
          } else if (shiftKeyDown || mouseWheelMoved) {
            const angles2 = this.tilt.getAngles();
            this.pan.updateOffsets(relativeMouseCoordinates, mouseWheelDelta, angles2);
          } else {
            this.tilt.updateAngles(relativeMouseCoordinates);
          }
          const camera = this, angles = this.tilt.getAngles(), persist = this.doesPersist(), offsets = this.pan.getOffsets();
          if (persist) {
            const key = _constants.GAMING_CAMERA, angles2 = this.tilt.getAngles(), json = {
              angles: angles2,
              offsets
            };
            (0, _localStorage.setJSON)(key, json);
          }
          const offsetsMatrix = (0, _matrix.offsetsMatrixFromOffsets)(offsets), positionMatrix = (0, _matrix.positionMatrixFromNothing)(), rotationsMatrix = (0, _matrix.rotationsMatrixFromAngles)(angles), projectionMatrix = (0, _matrix.projectionMatrixFromCameraAndCanvas)(camera, canvas), normalsMatrix = (0, _matrix.normalsMatrixFromRotationsMatrix)(rotationsMatrix);
          render(offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix);
        }
        static fromProperties(properties) {
          const { persist = _defaults.DEFAULT_PERSIST } = properties, pan = panFromProperties(properties), tilt = tiltFromProperties(properties), gamingCamera = _camera.default.fromProperties(_GamingCamera, properties, pan, tilt, persist);
          return gamingCamera;
        }
      };
      function panFromProperties(properties) {
        const { persist = _defaults.DEFAULT_PERSIST, mouseSensitivity = _defaults.DEFAULT_MOUSE_SENSITIVITY, mouseWheelSensitivity = _defaults.DEFAULT_MOUSE_WHEEL_SENSITIVITY } = properties;
        let { initialPosition = _defaults.DEFAULT_INITIAL_POSITION } = properties;
        let initialOffsets = (0, _vector.scale3)(initialPosition, _constants.INVERT_MULTIPLIER);
        if (persist) {
          const key = _constants.GAMING_CAMERA, json = (0, _localStorage.getJSON)(key);
          if (json !== null) {
            const { offsets } = json;
            initialOffsets = offsets;
          }
        }
        const pan = _pan.default.fromInitialOffsetsMouseSensitivityAndMouseWheelSensitivity(initialOffsets, mouseSensitivity, mouseWheelSensitivity);
        return pan;
      }
      function tiltFromProperties(properties) {
        const { persist = _defaults.DEFAULT_PERSIST } = properties;
        let { initialAngles = _defaults.DEFAULT_INITIAL_ANGLES } = properties;
        initialAngles = (0, _vector.scale2)(initialAngles, _constants.DEGREES_TO_RADIANS_MULTIPLIER);
        if (persist) {
          const key = _constants.GAMING_CAMERA, json = (0, _localStorage.getJSON)(key);
          if (json !== null) {
            const { angles } = json;
            initialAngles = angles;
          }
        }
        const clockwise = true, tilt = _tilt.default.fromInitialAnglesAndClockwise(initialAngles, clockwise);
        return tilt;
      }
    }
  });

  // lib/miscellaneous/zoom.js
  var require_zoom = __commonJS({
    "lib/miscellaneous/zoom.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Zoom;
        }
      });
      var _constants = require_constants();
      var Zoom = class _Zoom {
        constructor(distance, minimumDistance, mouseWheelDeltaMultiplier) {
          this.distance = distance;
          this.minimumDistance = minimumDistance;
          this.mouseWheelDeltaMultiplier = mouseWheelDeltaMultiplier;
        }
        getDistance() {
          return this.distance;
        }
        getMinimumDistance() {
          return this.minimumDistance;
        }
        getDeltaMultiplier() {
          return this.mouseWheelDeltaMultiplier;
        }
        updateDistance(mouseWheelDelta) {
          mouseWheelDelta = mouseWheelDelta * this.mouseWheelDeltaMultiplier;
          this.distance = this.distance - mouseWheelDelta;
          this.distance = Math.max(this.minimumDistance, this.distance);
        }
        static fromInitialDistanceAndMouseWheelSensitivity(initialDistance, mouseWheelSensitivity) {
          const distance = initialDistance, minimumDistance = _constants.MINIMUM_DISTANCE, mouseWheelDeltaMultiplier = _constants.MOUSE_WHEEL_DELTA_MULTIPLIER * mouseWheelSensitivity, zoom = new _Zoom(distance, minimumDistance, mouseWheelDeltaMultiplier);
          return zoom;
        }
      };
    }
  });

  // lib/element/camera/design.js
  var require_design = __commonJS({
    "lib/element/camera/design.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return DesignCamera;
        }
      });
      var _pan = /* @__PURE__ */ _interop_require_default(require_pan());
      var _tilt = /* @__PURE__ */ _interop_require_default(require_tilt());
      var _zoom = /* @__PURE__ */ _interop_require_default(require_zoom());
      var _camera = /* @__PURE__ */ _interop_require_default(require_camera());
      var _vector = require_vector();
      var _localStorage = require_localStorage();
      var _constants = require_constants();
      var _defaults = require_defaults();
      var _matrix = require_matrix2();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var DesignCamera = class _DesignCamera extends _camera.default {
        constructor(zFar, zNear, fieldOfView, pan, tilt, zoom, persist) {
          super(zFar, zNear, fieldOfView);
          this.pan = pan;
          this.tilt = tilt;
          this.zoom = zoom;
          this.persist = persist;
        }
        getPan() {
          return this.pan;
        }
        getTilt() {
          return this.tilt;
        }
        getZoom() {
          return this.zoom;
        }
        doesPersist() {
          return this.persist;
        }
        reset() {
          const key = _constants.DESIGN_CAMERA;
          (0, _localStorage.removeJSON)(key);
          this.pan = panFromProperties(this.properties);
          this.tilt = tiltFromProperties(this.properties);
          this.zoom = zoomFromProperties(this.properties);
        }
        update(relativeMouseCoordinates, mouseWheelDelta, shiftKeyDown, canvas, render) {
          const mouseWheelMoved = mouseWheelDelta !== 0;
          if (false) {
          } else if (shiftKeyDown) {
            const angles2 = this.tilt.getAngles();
            this.pan.updateOffsets(relativeMouseCoordinates, mouseWheelDelta, angles2);
          } else if (mouseWheelMoved) {
            this.zoom.updateDistance(mouseWheelDelta);
          } else {
            this.tilt.updateAngles(relativeMouseCoordinates);
          }
          const camera = this, angles = this.tilt.getAngles(), persist = this.doesPersist(), offsets = this.pan.getOffsets(), distance = this.zoom.getDistance();
          if (persist) {
            const key = _constants.DESIGN_CAMERA, json = {
              angles,
              offsets,
              distance
            };
            (0, _localStorage.setJSON)(key, json);
          }
          const offsetsMatrix = (0, _matrix.offsetsMatrixFromOffsets)(offsets), positionMatrix = (0, _matrix.positionMatrixFromDistance)(distance), rotationsMatrix = (0, _matrix.rotationsMatrixFromAngles)(angles), projectionMatrix = (0, _matrix.projectionMatrixFromCameraAndCanvas)(camera, canvas), normalsMatrix = (0, _matrix.normalsMatrixFromRotationsMatrix)(rotationsMatrix);
          render(offsetsMatrix, normalsMatrix, positionMatrix, rotationsMatrix, projectionMatrix);
        }
        static fromProperties(properties) {
          const { persist = _defaults.DEFAULT_PERSIST } = properties, pan = panFromProperties(properties), tilt = tiltFromProperties(properties), zoom = zoomFromProperties(properties), designCamera = _camera.default.fromProperties(_DesignCamera, properties, pan, tilt, zoom, persist);
          return designCamera;
        }
      };
      function panFromProperties(properties) {
        const { persist = _defaults.DEFAULT_PERSIST, mouseSensitivity = _defaults.DEFAULT_MOUSE_SENSITIVITY, mouseWheelSensitivity = _defaults.DEFAULT_MOUSE_WHEEL_SENSITIVITY } = properties;
        let { initialOffsets = _defaults.DEFAULT_INITIAL_OFFSETS } = properties;
        if (persist) {
          const key = _constants.DESIGN_CAMERA, json = (0, _localStorage.getJSON)(key);
          if (json !== null) {
            const { offsets } = json;
            initialOffsets = offsets;
          }
        }
        const pan = _pan.default.fromInitialOffsetsMouseSensitivityAndMouseWheelSensitivity(initialOffsets, mouseSensitivity, mouseWheelSensitivity);
        return pan;
      }
      function tiltFromProperties(properties) {
        const { persist = _defaults.DEFAULT_PERSIST } = properties;
        let { initialAngles = _defaults.DEFAULT_INITIAL_ANGLES } = properties;
        initialAngles = (0, _vector.scale2)(initialAngles, _constants.DEGREES_TO_RADIANS_MULTIPLIER);
        if (persist) {
          const key = _constants.DESIGN_CAMERA, json = (0, _localStorage.getJSON)(key);
          if (json !== null) {
            const { angles } = json;
            initialAngles = angles;
          }
        }
        const tilt = _tilt.default.fromInitialAngles(initialAngles);
        return tilt;
      }
      function zoomFromProperties(properties) {
        const { persist = _defaults.DEFAULT_PERSIST, mouseWheelSensitivity = _defaults.DEFAULT_MOUSE_WHEEL_SENSITIVITY } = properties;
        let { initialDistance = _defaults.DEFAULT_INITIAL_DISTANCE } = properties;
        if (persist) {
          const key = _constants.DESIGN_CAMERA, json = (0, _localStorage.getJSON)(key);
          if (json !== null) {
            const { distance } = json;
            initialDistance = distance;
          }
        }
        const zoom = _zoom.default.fromInitialDistanceAndMouseWheelSensitivity(initialDistance, mouseWheelSensitivity);
        return zoom;
      }
    }
  });

  // lib/utilities/preload.js
  var require_preload = __commonJS({
    "lib/utilities/preload.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get default() {
          return _default;
        },
        get preloadImageMap() {
          return preloadImageMap;
        },
        get preloadImages() {
          return preloadImages;
        }
      });
      var _necessary = require_browser();
      var _constants = require_constants();
      var { forEach } = _necessary.asynchronousUtilities;
      function preloadImages(host, imageNames, imageDirectoryURI, callback) {
        const images = [], context = {
          images
        };
        forEach(imageNames, (imageName, next, done2, context2) => {
          const src = `${host}${imageDirectoryURI}/${imageName}`, image = new Image(), crossOrigin = _constants.ANONYMOUS;
          Object.assign(image, {
            src,
            onload,
            crossOrigin
          });
          function onload() {
            images.push(image);
            next();
          }
        }, done, context);
        function done() {
          const { images: images2 } = context;
          callback(images2, imageNames);
        }
      }
      function preloadImageMap(host, imageMapURI, imageMapJSON, callback) {
        const src = `${host}${imageMapURI}`, imageMap = new Image(), crossOrigin = _constants.ANONYMOUS;
        Object.assign(imageMap, {
          src,
          onload,
          crossOrigin
        });
        function onload(event) {
          callback(imageMap, imageMapJSON);
        }
      }
      var _default = {
        preloadImages,
        preloadImageMap
      };
    }
  });

  // lib/primitive/normal.js
  var require_normal = __commonJS({
    "lib/primitive/normal.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Normal;
        }
      });
      var _array = require_array2();
      var _vector = require_vector();
      var Normal = class _Normal {
        constructor(extent) {
          this.extent = extent;
        }
        getExtent() {
          return this.extent;
        }
        clone() {
          const extent = cloneExtent(this.extent), normal = new _Normal(extent);
          return normal;
        }
        static fromVertices(vertices) {
          const firstVertex = (0, _array.first)(vertices), secondVertex = (0, _array.second)(vertices), thirdVertex = (0, _array.third)(vertices), firstPosition = firstVertex.getPosition(), secondPosition = secondVertex.getPosition(), thirdPosition = thirdVertex.getPosition(), firstExtent = (0, _vector.subtract3)(secondPosition, firstPosition), secondExtent = (0, _vector.subtract3)(thirdPosition, firstPosition), extent = (0, _vector.normalise3)((0, _vector.cross3)(firstExtent, secondExtent)), normal = new _Normal(extent);
          return normal;
        }
      };
      function cloneExtent(extent) {
        return extent.slice();
      }
    }
  });

  // lib/primitive/vertex.js
  var require_vertex = __commonJS({
    "lib/primitive/vertex.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Vertex;
        }
      });
      var _rotation = require_rotation();
      var Vertex = class _Vertex {
        constructor(position) {
          this.position = position;
        }
        getPosition() {
          return this.position;
        }
        rotate(rotationQuaternion) {
          this.position = (0, _rotation.rotatePosition)(this.position, rotationQuaternion);
        }
        applyTransform(transform) {
          this.position = transform(this.position);
        }
        clone() {
          const position = this.position.slice(), vertex = new _Vertex(position);
          return vertex;
        }
        static fromPosition(position) {
          const vertex = new _Vertex(position);
          return vertex;
        }
        static fromCoordinateTuple(coordinateTuple) {
          const position = coordinateTuple.slice(), vertex = new _Vertex(position);
          return vertex;
        }
      };
    }
  });

  // lib/utilities/facet.js
  var require_facet = __commonJS({
    "lib/utilities/facet.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get calculateArea() {
          return calculateArea;
        },
        get calculateEdges() {
          return calculateEdges;
        },
        get calculateNormal() {
          return calculateNormal;
        },
        get cloneEdges() {
          return cloneEdges;
        },
        get cloneNormal() {
          return cloneNormal;
        },
        get cloneVertices() {
          return cloneVertices;
        }
      });
      var _constants = require_constants();
      var _array = require_array2();
      var _vector = require_vector();
      function cloneEdges(edges) {
        edges = edges.map((edge) => {
          edge = edge.clone();
          return edge;
        });
        return edges;
      }
      function cloneNormal(normal) {
        normal = normal.clone();
        return normal;
      }
      function cloneVertices(vertices) {
        vertices = vertices.map((vertex) => {
          vertex = vertex.clone();
          return vertex;
        });
        return vertices;
      }
      function calculateEdges(vertices, Edge) {
        const edges = vertices.map((vertex, index) => {
          const startIndex = index, endIndex = (startIndex + 1) % _constants.VERTICES_LENGTH, startVertex = vertices[startIndex], endVertex = vertices[endIndex], edge = Edge.fromStartVertexAndEndVertex(startVertex, endVertex);
          return edge;
        });
        return edges;
      }
      function calculateNormal(vertices, Normal) {
        const normal = Normal.fromVertices(vertices);
        return normal;
      }
      function calculateArea(vertices) {
        const firstVertex = (0, _array.first)(vertices), secondVertex = (0, _array.second)(vertices), thirdVertex = (0, _array.third)(vertices), firstVertexPosition = firstVertex.getPosition(), secondVertexPosition = secondVertex.getPosition(), thirdVertexPosition = thirdVertex.getPosition(), firstExtent = (0, _vector.subtract3)(secondVertexPosition, firstVertexPosition), secondExtent = (0, _vector.subtract3)(thirdVertexPosition, firstVertexPosition), area = (0, _vector.length3)((0, _vector.cross3)(firstExtent, secondExtent)) / 2;
        return area;
      }
    }
  });

  // lib/primitive/facet.js
  var require_facet2 = __commonJS({
    "lib/primitive/facet.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return Facet;
        }
      });
      var _edge = /* @__PURE__ */ _interop_require_default(require_edge());
      var _normal = /* @__PURE__ */ _interop_require_default(require_normal());
      var _vertex = /* @__PURE__ */ _interop_require_default(require_vertex());
      var _array = require_array2();
      var _constants = require_constants();
      var _facet = require_facet();
      var _midPoint = require_midPoint();
      var _intersection = require_intersection();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Facet = class {
        constructor(vertices, normal, edges) {
          this.vertices = vertices;
          this.normal = normal;
          this.edges = edges;
        }
        getVertices() {
          return this.vertices;
        }
        getNormal() {
          return this.normal;
        }
        getEdges() {
          return this.edges;
        }
        getVertexPositions() {
          const vertexPositions = this.vertices.map((vertex) => {
            const vertexPosition = vertex.getPosition();
            return vertexPosition;
          });
          return vertexPositions;
        }
        getVertexNormals() {
          const normalExtent = this.normal.getExtent(), vertexNormal = normalExtent, vertexNormals = [
            vertexNormal,
            vertexNormal,
            vertexNormal
          ];
          return vertexNormals;
        }
        getVertexIndexes(index) {
          const vertexIndex = index * 3, vertexIndexes = [
            vertexIndex + 0,
            vertexIndex + 1,
            vertexIndex + 2
          ];
          return vertexIndexes;
        }
        isMasked(maskingFacet) {
          const maskingEdges = maskingFacet.getMaskingEdges(), midPointPosition = (0, _midPoint.calculateMidPointPosition)(this.vertices), midPointPositionToOneSideOfMaskingEdges = (0, _midPoint.isMidPointPositionToOneSideOfMaskingEdges)(midPointPosition, maskingEdges), masked = midPointPositionToOneSideOfMaskingEdges;
          return masked;
        }
        permute(places) {
          this.vertices = (0, _array.permute)(this.vertices, places);
          this.normal = (0, _facet.calculateNormal)(this.vertices, _normal.default);
          this.edges = (0, _facet.calculateEdges)(this.vertices, _edge.default);
        }
        rotate(rotationQuaternion) {
          this.vertices.forEach((vertex) => {
            vertex.rotate(rotationQuaternion);
          });
          this.normal = (0, _facet.calculateNormal)(this.vertices, _normal.default);
          this.edges = (0, _facet.calculateEdges)(this.vertices, _edge.default);
        }
        applyTransform(transform) {
          this.vertices.forEach((vertex) => {
            vertex.applyTransform(transform);
          });
          this.normal = (0, _facet.calculateNormal)(this.vertices, _normal.default);
          this.edges = (0, _facet.calculateEdges)(this.vertices, _edge.default);
        }
        splitWithIntersections(intersections, smallerFacets, marginOfError) {
          const nonNullIntersections = (0, _intersection.calculateNonNullIntersections)(intersections), nonNullIntersectionsLength = nonNullIntersections.length;
          switch (nonNullIntersectionsLength) {
            case 2:
              this.splitWithTwoNonNullIntersections(intersections, smallerFacets, marginOfError);
              break;
            case 1:
              this.splitWithOneNonNullIntersection(intersections, smallerFacets, marginOfError);
              break;
            case 0:
              this.splitWithNoNonNullIntersections(intersections, smallerFacets, marginOfError);
              break;
          }
        }
        splitWithTwoNonNullIntersections(intersections, smallerFacets, marginOfError) {
          const nullIntersectionIndex = (0, _intersection.calculateNullIntersectionIndex)(intersections), places = (_constants.VERTICES_LENGTH - nullIntersectionIndex) % _constants.VERTICES_LENGTH;
          intersections = (0, _array.permute)(intersections, places);
          intersections = intersections.slice(1);
          this.permute(places);
          const startVertexPositionIndexes = [
            1,
            2
          ], endVertexPositionIndexes = [
            2,
            0
          ], indexTuples = [
            [
              0,
              1,
              3
            ],
            [
              3,
              4,
              0
            ],
            [
              3,
              2,
              4
            ]
          ];
          this.splitWithIndexTuplesAndIntersections(startVertexPositionIndexes, endVertexPositionIndexes, indexTuples, intersections, smallerFacets, marginOfError);
        }
        splitWithOneNonNullIntersection(intersections, smallerFacets, marginOfError) {
          const nonNullIntersectionIndex = (0, _intersection.calculateNonNullIntersectionIndex)(intersections), places = (_constants.VERTICES_LENGTH - nonNullIntersectionIndex) % _constants.VERTICES_LENGTH;
          intersections = (0, _array.permute)(intersections, places);
          intersections = intersections.slice(0, 1);
          this.permute(places);
          const startVertexPositionIndexes = [
            0
          ], endVertexPositionIndexes = [
            1
          ], indexTuples = [
            [
              0,
              3,
              2
            ],
            [
              3,
              1,
              2
            ]
          ];
          this.splitWithIndexTuplesAndIntersections(startVertexPositionIndexes, endVertexPositionIndexes, indexTuples, intersections, smallerFacets, marginOfError);
        }
        splitWithNoNonNullIntersections(intersections, smallerFacets, marginOfError) {
          const smallerFacet = this.fromVerticesAndMarginOfError(this.vertices, marginOfError);
          smallerFacets.push(smallerFacet);
        }
        splitWithIndexTuplesAndIntersections(startVertexPositionIndexes, endVertexPositionIndexes, indexTuples, intersections, smallerFacets, marginOfError) {
          const vertexPositions = this.getVertexPositions(), intermediateVertexPositions = intersections.map((intersection, index) => {
            const startVertexPositionIndex = startVertexPositionIndexes[index], endVertexPositionIndex = endVertexPositionIndexes[index], startVertexPosition = vertexPositions[startVertexPositionIndex], endVertexPosition = vertexPositions[endVertexPositionIndex], intermediateVertexPosition = (0, _intersection.calculateIntermediateVertexPosition)(startVertexPosition, endVertexPosition, intersection);
            return intermediateVertexPosition;
          });
          (0, _array.add)(vertexPositions, intermediateVertexPositions);
          indexTuples.forEach((indexTuple) => {
            const positions = vertexPositions, indexes = indexTuple, facet = this, smallerFacet = smallerFacetFromPositionsIndexesFacetAndMarginOfError(positions, indexes, facet, marginOfError);
            if (smallerFacet !== null) {
              smallerFacets.push(smallerFacet);
            }
          });
        }
      };
      function smallerFacetFromPositionsIndexesFacetAndMarginOfError(positions, indexes, facet, marginOfError) {
        const vertices = indexes.map((index) => {
          let position = positions[index];
          position = position.slice();
          const vertex = _vertex.default.fromPosition(position);
          return vertex;
        }), smallerFacet = facet.fromVerticesAndMarginOfError(vertices, marginOfError);
        return smallerFacet;
      }
    }
  });

  // lib/primitive/facet/coloured.js
  var require_coloured = __commonJS({
    "lib/primitive/facet/coloured.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ColouredFacet;
        }
      });
      var _edge = /* @__PURE__ */ _interop_require_default(require_edge());
      var _facet = /* @__PURE__ */ _interop_require_default(require_facet2());
      var _normal = /* @__PURE__ */ _interop_require_default(require_normal());
      var _vertex = /* @__PURE__ */ _interop_require_default(require_vertex());
      var _approximate = require_approximate();
      var _vertices = require_vertices();
      var _facet1 = require_facet();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ColouredFacet = class _ColouredFacet extends _facet.default {
        constructor(vertices, normal, edges, rgba) {
          super(vertices, normal, edges);
          this.rgba = rgba;
        }
        getVertexColours() {
          const vertexColour = this.rgba, vertexColours = [
            vertexColour,
            vertexColour,
            vertexColour
          ];
          return vertexColours;
        }
        fromVerticesAndMarginOfError(vertices, marginOfError) {
          let colouredFacet = null;
          const area = (0, _facet1.calculateArea)(vertices), areaApproximatelyEqualToZero = (0, _approximate.isApproximatelyEqualToZero)(area, marginOfError);
          if (!areaApproximatelyEqualToZero) {
            const normal = (0, _facet1.calculateNormal)(vertices, _normal.default), edges = (0, _facet1.calculateEdges)(vertices, _edge.default);
            colouredFacet = new _ColouredFacet(vertices, normal, edges, this.rgba);
          }
          return colouredFacet;
        }
        clone() {
          let vertices = this.getVertices(), normal = this.getNormal(), edges = this.getEdges();
          vertices = (0, _facet1.cloneVertices)(vertices);
          normal = (0, _facet1.cloneNormal)(normal);
          edges = (0, _facet1.cloneEdges)(edges);
          const colouredFacet = new _ColouredFacet(vertices, normal, edges, this.rgba);
          return colouredFacet;
        }
        static fromCoordinateTuplesIndexTupleColourAndMarginOfError(coordinateTuples, indexTuple, colour, marginOfError) {
          let colouredFacet = null;
          const vertices = (0, _vertices.verticesFromCoordinateTuplesAndIndexTuple)(coordinateTuples, indexTuple, _vertex.default), area = (0, _facet1.calculateArea)(vertices), areaApproximatelyEqualToZero = (0, _approximate.isApproximatelyEqualToZero)(area, marginOfError);
          if (!areaApproximatelyEqualToZero) {
            const normal = (0, _facet1.calculateNormal)(vertices, _normal.default), edges = (0, _facet1.calculateEdges)(vertices, _edge.default), rgba = [
              ...colour,
              1
            ];
            colouredFacet = new _ColouredFacet(vertices, normal, edges, rgba);
          }
          return colouredFacet;
        }
      };
    }
  });

  // lib/element/canvas/coloured.js
  var require_coloured2 = __commonJS({
    "lib/element/canvas/coloured.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ColouredCanvasElement;
        }
      });
      var _canvas = /* @__PURE__ */ _interop_require_default(require_canvas());
      var _coloured = /* @__PURE__ */ _interop_require_default(require_coloured());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var ColouredCanvasElement = class extends _canvas.default {
        constructor(maskReference, transform, facets, masks, coordinates, indexes, colour) {
          super(maskReference, transform, facets, masks);
          this.coordinates = coordinates;
          this.indexes = indexes;
          this.colour = colour;
        }
        createFacets(marginOfError) {
          super.createFacets(marginOfError);
          const indexTuples = this.indexes, facets = indexTuples.reduce((facets2, indexTuple) => {
            const coordinateTuples = this.coordinates, colouredFacet = _coloured.default.fromCoordinateTuplesIndexTupleColourAndMarginOfError(coordinateTuples, indexTuple, this.colour, marginOfError), facet = colouredFacet;
            if (facet !== null) {
              facets2.push(facet);
            }
            return facets2;
          }, []);
          this.setFacets(facets);
        }
        addFacets(colourRenderer, textureRenderer) {
          const facets = this.getFacets();
          colourRenderer.addFacets(facets);
          super.addFacets(colourRenderer, textureRenderer);
        }
        static fromProperties(Class, properties, coordinates, indexes, colour, ...remainingArguments) {
          return _canvas.default.fromProperties(Class, properties, coordinates, indexes, colour, ...remainingArguments);
        }
      };
    }
  });

  // lib/utilities/texture.js
  var require_texture5 = __commonJS({
    "lib/utilities/texture.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get calculateAdjustedTextureCoordinateTuples() {
          return calculateAdjustedTextureCoordinateTuples;
        },
        get calculateMappedTextureCoordinateTuples() {
          return calculateMappedTextureCoordinateTuples;
        },
        get cloneTextureCoordinateTuples() {
          return cloneTextureCoordinateTuples;
        }
      });
      var _vertices = require_vertices();
      var _matrix = require_matrix();
      var _array = require_array2();
      var _quaternion = require_quaternion();
      var _vector = require_vector();
      function cloneTextureCoordinateTuples(textureCoordinateTuples) {
        textureCoordinateTuples = textureCoordinateTuples.map((textureCoordinateTuple) => {
          textureCoordinateTuple = textureCoordinateTuple.slice();
          return textureCoordinateTuple;
        });
        return textureCoordinateTuples;
      }
      function calculateMappedTextureCoordinateTuples(textureCoordinateTuples, extent) {
        const { left, bottom, width, height } = extent, mappedTextureCoordinateTuples = textureCoordinateTuples.map((textureCoordinateTuple) => {
          const mappedTextureCoordinateTuple = (0, _vector.add2)((0, _vector.multiply2)(textureCoordinateTuple, [
            width,
            height
          ]), [
            left,
            bottom
          ]);
          return mappedTextureCoordinateTuple;
        });
        return mappedTextureCoordinateTuples;
      }
      function calculateAdjustedTextureCoordinateTuples(vertices, normal, parentVertices, textureCoordinateTuples) {
        const arbitraryRotationQuaternion = (0, _quaternion.calculateArbitraryRotationQuaternion)(normal), rotationQuaternion = arbitraryRotationQuaternion;
        const rotatedVertices = (0, _vertices.rotateVertices)(vertices, rotationQuaternion);
        parentVertices = (0, _vertices.rotateVertices)(parentVertices, rotationQuaternion);
        vertices = rotatedVertices;
        const firstVertex = (0, _array.first)(vertices), secondVertex = (0, _array.second)(vertices), thirdVertex = (0, _array.third)(vertices), firstParentVertex = (0, _array.first)(parentVertices), secondParentVertex = (0, _array.second)(parentVertices), thirdParentVertex = (0, _array.third)(parentVertices), firstTextureCoordinateTuple = (0, _array.first)(textureCoordinateTuples), secondTextureCoordinateTuple = (0, _array.second)(textureCoordinateTuples), thirdTextureCoordinateTuple = (0, _array.third)(textureCoordinateTuples), firstVertexPosition = firstVertex.getPosition(), secondVertexPosition = secondVertex.getPosition(), thirdVertexPosition = thirdVertex.getPosition(), firstParentVertexPosition = firstParentVertex.getPosition(), secondParentVertexPosition = secondParentVertex.getPosition(), thirdParentVertexPosition = thirdParentVertex.getPosition(), R1x = firstVertexPosition[0], R1y = firstVertexPosition[1], R2x = secondVertexPosition[0], R2y = secondVertexPosition[1], R3x = thirdVertexPosition[0], R3y = thirdVertexPosition[1], P1x = firstParentVertexPosition[0], P2x = secondParentVertexPosition[0], P3x = thirdParentVertexPosition[0], P1y = firstParentVertexPosition[1], P2y = secondParentVertexPosition[1], P3y = thirdParentVertexPosition[1], P1u = firstTextureCoordinateTuple[0], P1v = firstTextureCoordinateTuple[1], P2u = secondTextureCoordinateTuple[0], P2v = secondTextureCoordinateTuple[1], P3u = thirdTextureCoordinateTuple[0], P3v = thirdTextureCoordinateTuple[1], textureCoordinatesMatrix = (0, _matrix.invert3)([
          1,
          1,
          1,
          P1u,
          P2u,
          P3u,
          P1v,
          P2v,
          P3v
        ]), firstTransformedParentVerticesComponent = (0, _vector.transform3)([
          P1x,
          P2x,
          P3x
        ], textureCoordinatesMatrix), secondTransformedParentVerticesComponent = (0, _vector.transform3)([
          P1y,
          P2y,
          P3y
        ], textureCoordinatesMatrix), Ox = firstTransformedParentVerticesComponent[0], Ux = firstTransformedParentVerticesComponent[1], Vx = firstTransformedParentVerticesComponent[2], Oy = secondTransformedParentVerticesComponent[0], Uy = secondTransformedParentVerticesComponent[1], Vy = secondTransformedParentVerticesComponent[2], transformedParentVerticesMatrix = (0, _matrix.invert2)([
          Ux,
          Uy,
          Vx,
          Vy
        ]), firstAdjustedTextureCoordinate = (0, _vector.transform2)([
          R1x - Ox,
          R1y - Oy
        ], transformedParentVerticesMatrix), secondAdjustedTextureCoordinate = (0, _vector.transform2)([
          R2x - Ox,
          R2y - Oy
        ], transformedParentVerticesMatrix), thirdAdjustedTextureCoordinate = (0, _vector.transform2)([
          R3x - Ox,
          R3y - Oy
        ], transformedParentVerticesMatrix), adjustedTextureCoordinateTuple = [
          firstAdjustedTextureCoordinate,
          secondAdjustedTextureCoordinate,
          thirdAdjustedTextureCoordinate
        ];
        return adjustedTextureCoordinateTuple;
      }
    }
  });

  // lib/primitive/facet/textured.js
  var require_textured = __commonJS({
    "lib/primitive/facet/textured.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TexturedFacet;
        }
      });
      var _edge = /* @__PURE__ */ _interop_require_default(require_edge());
      var _facet = /* @__PURE__ */ _interop_require_default(require_facet2());
      var _normal = /* @__PURE__ */ _interop_require_default(require_normal());
      var _vertex = /* @__PURE__ */ _interop_require_default(require_vertex());
      var _array = require_array2();
      var _approximate = require_approximate();
      var _vertices = require_vertices();
      var _facet1 = require_facet();
      var _texture = require_texture5();
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var TexturedFacet = class _TexturedFacet extends _facet.default {
        constructor(vertices, normal, edges, imageName, textureCoordinateTuples) {
          super(vertices, normal, edges);
          this.imageName = imageName;
          this.textureCoordinateTuples = textureCoordinateTuples;
        }
        getImageName() {
          return this.imageName;
        }
        getTextureCoordinateTuples() {
          return this.textureCoordinateTuples;
        }
        getMappedTextureCoordinateTuples(imageMapJSON) {
          const json = imageMapJSON[this.imageName], extent = json, mappedTextureCoordinateTuples = (0, _texture.calculateMappedTextureCoordinateTuples)(this.textureCoordinateTuples, extent);
          return mappedTextureCoordinateTuples;
        }
        permute(places) {
          super.permute(places);
          this.textureCoordinateTuples = (0, _array.permute)(this.textureCoordinateTuples, places);
        }
        fromVerticesAndMarginOfError(vertices, marginOfError) {
          let texturedFacet = null;
          const area = (0, _facet1.calculateArea)(vertices), areaApproximatelyEqualToZero = (0, _approximate.isApproximatelyEqualToZero)(area, marginOfError);
          if (!areaApproximatelyEqualToZero) {
            const normal = (0, _facet1.calculateNormal)(vertices, _normal.default), parentVertices = this.vertices, adjustedTextureCoordinateTuple = (0, _texture.calculateAdjustedTextureCoordinateTuples)(vertices, normal, parentVertices, this.textureCoordinateTuples), edges = (0, _facet1.calculateEdges)(vertices, _edge.default), imageName = this.imageName, textureCoordinateTuples = adjustedTextureCoordinateTuple;
            texturedFacet = new _TexturedFacet(vertices, normal, edges, imageName, textureCoordinateTuples);
          }
          return texturedFacet;
        }
        clone() {
          let vertices = this.getVertices(), normal = this.getNormal(), edges = this.getEdges();
          vertices = (0, _facet1.cloneVertices)(vertices);
          normal = (0, _facet1.cloneNormal)(normal);
          edges = (0, _facet1.cloneEdges)(edges);
          const imageName = this.imageName, textureCoordinateTuples = (0, _texture.cloneTextureCoordinateTuples)(this.textureCoordinateTuples), texturedFacet = new _TexturedFacet(vertices, normal, edges, imageName, textureCoordinateTuples);
          return texturedFacet;
        }
        static fromTextureCoordinateTuplesCoordinatesTuplesIndexTupleImageNameAndMarginOfError(textureCoordinateTuples, coordinateTuples, indexTuple, imageName, marginOfError) {
          let texturedFacet = null;
          const vertices = (0, _vertices.verticesFromCoordinateTuplesAndIndexTuple)(coordinateTuples, indexTuple, _vertex.default), area = (0, _facet1.calculateArea)(vertices), areaApproximatelyEqualToZero = (0, _approximate.isApproximatelyEqualToZero)(area, marginOfError);
          if (!areaApproximatelyEqualToZero) {
            const normal = (0, _facet1.calculateNormal)(vertices, _normal.default), edges = (0, _facet1.calculateEdges)(vertices, _edge.default);
            texturedFacet = new _TexturedFacet(vertices, normal, edges, imageName, textureCoordinateTuples);
          }
          return texturedFacet;
        }
      };
    }
  });

  // lib/element/canvas/textured.js
  var require_textured2 = __commonJS({
    "lib/element/canvas/textured.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TexturedCanvasElement;
        }
      });
      var _canvas = /* @__PURE__ */ _interop_require_default(require_canvas());
      var _textured = /* @__PURE__ */ _interop_require_default(require_textured());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var TexturedCanvasElement = class extends _canvas.default {
        constructor(maskReference, transform, facets, masks, coordinates, indexes, imageName, textureCoordinates) {
          super(maskReference, transform, facets, masks);
          this.coordinates = coordinates;
          this.indexes = indexes;
          this.imageName = imageName;
          this.textureCoordinates = textureCoordinates;
        }
        createFacets(marginOfError) {
          super.createFacets(marginOfError);
          const indexTuples = this.indexes, facets = indexTuples.reduce((facets2, indexTuple, index) => {
            const vertexTextureCoordinateTuples = this.textureCoordinates[index], coordinateTuples = this.coordinates, texturedFacet = _textured.default.fromTextureCoordinateTuplesCoordinatesTuplesIndexTupleImageNameAndMarginOfError(vertexTextureCoordinateTuples, coordinateTuples, indexTuple, this.imageName, marginOfError), facet = texturedFacet;
            if (facet !== null) {
              facets2.push(facet);
            }
            return facets2;
          }, []);
          this.setFacets(facets);
        }
        addFacets(colourRenderer, textureRenderer) {
          const facets = this.getFacets();
          textureRenderer.addFacets(facets);
          super.addFacets(colourRenderer, textureRenderer);
        }
        static fromProperties(Class, properties, coordinates, indexes, imageName, textureCoordinates, ...remainingArguments) {
          return _canvas.default.fromProperties(Class, properties, coordinates, indexes, imageName, textureCoordinates, ...remainingArguments);
        }
      };
    }
  });

  // lib/index.js
  var require_index = __commonJS({
    "lib/index.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      function _export(target, all) {
        for (var name in all) Object.defineProperty(target, name, {
          enumerable: true,
          get: Object.getOwnPropertyDescriptor(all, name).get
        });
      }
      _export(exports, {
        get Camera() {
          return _camera.default;
        },
        get Canvas() {
          return _canvas.default;
        },
        get CanvasElement() {
          return _canvas1.default;
        },
        get ColouredCanvasElement() {
          return _coloured.default;
        },
        get DesignCamera() {
          return _design.default;
        },
        get GamingCamera() {
          return _gaming.default;
        },
        get Mask() {
          return _mask.default;
        },
        get Part() {
          return _part.default;
        },
        get React() {
          return _react.default;
        },
        get Scene() {
          return _scene.default;
        },
        get TexturedCanvasElement() {
          return _textured.default;
        },
        get matrixMaths() {
          return _matrix.default;
        },
        get preloadUtilities() {
          return _preload.default;
        },
        get vectorMaths() {
          return _vector.default;
        }
      });
      var _canvas = /* @__PURE__ */ _interop_require_default(require_canvas2());
      var _react = /* @__PURE__ */ _interop_require_default(require_react());
      var _mask = /* @__PURE__ */ _interop_require_default(require_mask());
      var _part = /* @__PURE__ */ _interop_require_default(require_part());
      var _scene = /* @__PURE__ */ _interop_require_default(require_scene());
      var _camera = /* @__PURE__ */ _interop_require_default(require_camera());
      var _gaming = /* @__PURE__ */ _interop_require_default(require_gaming());
      var _design = /* @__PURE__ */ _interop_require_default(require_design());
      var _canvas1 = /* @__PURE__ */ _interop_require_default(require_canvas());
      var _preload = /* @__PURE__ */ _interop_require_default(require_preload());
      var _coloured = /* @__PURE__ */ _interop_require_default(require_coloured2());
      var _textured = /* @__PURE__ */ _interop_require_default(require_textured2());
      var _vector = /* @__PURE__ */ _interop_require_default(require_vector());
      var _matrix = /* @__PURE__ */ _interop_require_default(require_matrix());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
    }
  });

  // lib/example/element/colouredSquare.js
  var require_colouredSquare = __commonJS({
    "lib/example/element/colouredSquare.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return ColouredSquare;
        }
      });
      var _index = require_index();
      var coordinates = [
        [
          0,
          0,
          0
        ],
        [
          1,
          0,
          0
        ],
        [
          0,
          1,
          0
        ],
        [
          1,
          1,
          0
        ]
      ];
      var indexes = [
        [
          0,
          1,
          3
        ],
        [
          3,
          2,
          0
        ]
      ];
      var defaultColour = [
        1,
        0,
        0
      ];
      var ColouredSquare = class _ColouredSquare extends _index.ColouredCanvasElement {
        static fromProperties(properties) {
          const { colour = defaultColour } = properties, colouredSquare = _index.ColouredCanvasElement.fromProperties(_ColouredSquare, properties, coordinates, indexes, colour);
          return colouredSquare;
        }
      };
    }
  });

  // lib/example/element/face.js
  var require_face = __commonJS({
    "lib/example/element/face.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _colouredSquare = /* @__PURE__ */ _interop_require_default(require_colouredSquare());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Face = (properties) => {
        const { colour } = properties;
        return /* @__PURE__ */ React.createElement(_colouredSquare.default, {
          colour,
          position: [
            -0.5,
            -0.5,
            0.5
          ]
        });
      };
      var _default = Face;
    }
  });

  // lib/example/element/cube.js
  var require_cube = __commonJS({
    "lib/example/element/cube.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _face = /* @__PURE__ */ _interop_require_default(require_face());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var defaultColour = [
        1,
        1,
        0
      ];
      var Cube = (properties) => {
        const { colour = defaultColour } = properties;
        return [
          /* @__PURE__ */ React.createElement(_face.default, {
            colour,
            rotations: [
              0,
              0,
              0
            ]
          }),
          /* @__PURE__ */ React.createElement(_face.default, {
            colour,
            rotations: [
              90,
              0,
              0
            ]
          }),
          /* @__PURE__ */ React.createElement(_face.default, {
            colour,
            rotations: [
              0,
              90,
              0
            ]
          }),
          /* @__PURE__ */ React.createElement(_face.default, {
            colour,
            rotations: [
              180,
              0,
              0
            ]
          }),
          /* @__PURE__ */ React.createElement(_face.default, {
            colour,
            rotations: [
              -90,
              0,
              0
            ]
          }),
          /* @__PURE__ */ React.createElement(_face.default, {
            colour,
            rotations: [
              0,
              -90,
              0
            ]
          })
        ];
      };
      var _default = Cube;
    }
  });

  // lib/example/cube.js
  var require_cube2 = __commonJS({
    "lib/example/cube.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var _cube = /* @__PURE__ */ _interop_require_default(require_cube());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var cubeExample = () => {
        const canvas = new _index.Canvas();
        return /* @__PURE__ */ React.createElement(_index.Scene, {
          canvas
        }, /* @__PURE__ */ React.createElement(_index.Part, null, /* @__PURE__ */ React.createElement(_cube.default, {
          colour: [
            0,
            1,
            0
          ]
        })), /* @__PURE__ */ React.createElement(_index.DesignCamera, {
          persist: true
        }));
      };
      var _default = cubeExample;
    }
  });

  // lib/example/element/texturedQuadrangle.js
  var require_texturedQuadrangle = __commonJS({
    "lib/example/element/texturedQuadrangle.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TexturedQuadrangle;
        }
      });
      var _index = require_index();
      var coordinates = [
        [
          0,
          0,
          0
        ],
        [
          1,
          0,
          0
        ],
        [
          0,
          1,
          0
        ],
        [
          1,
          1,
          0
        ]
      ];
      var indexes = [
        [
          0,
          1,
          3
        ],
        [
          3,
          2,
          0
        ]
      ];
      var defaultImageName = "plaster.jpg";
      var defaultTextureCoordinates = [
        [
          [
            0,
            0
          ],
          [
            2,
            0
          ],
          [
            2,
            2
          ]
        ],
        [
          [
            2,
            2
          ],
          [
            0,
            2
          ],
          [
            0,
            0
          ]
        ]
      ];
      var TexturedQuadrangle = class _TexturedQuadrangle extends _index.TexturedCanvasElement {
        static fromProperties(properties) {
          const { imageName = defaultImageName, textureCoordinates = defaultTextureCoordinates } = properties, texturedQuadrangle = _index.TexturedCanvasElement.fromProperties(_TexturedQuadrangle, properties, coordinates, indexes, imageName, textureCoordinates);
          return texturedQuadrangle;
        }
      };
    }
  });

  // lib/example/tiling.js
  var require_tiling = __commonJS({
    "lib/example/tiling.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var _colouredSquare = /* @__PURE__ */ _interop_require_default(require_colouredSquare());
      var _texturedQuadrangle = /* @__PURE__ */ _interop_require_default(require_texturedQuadrangle());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var { preloadImages } = _index.preloadUtilities;
      var { host, imageNames, imageDirectoryURI } = globalThis;
      var tilingExample = () => {
        preloadImages(host, imageNames, imageDirectoryURI, (images, imageNames2) => {
          const canvas = new _index.Canvas();
          return /* @__PURE__ */ React.createElement(_index.Scene, {
            canvas
          }, /* @__PURE__ */ React.createElement(_index.Part, {
            images,
            imageNames: imageNames2,
            imageTiling: true
          }, /* @__PURE__ */ React.createElement(_index.Mask, {
            reference: "mask"
          }, /* @__PURE__ */ React.createElement(_colouredSquare.default, {
            scale: [
              0.25,
              0.25,
              1
            ],
            position: [
              0.125,
              0.125,
              0.125
            ]
          })), /* @__PURE__ */ React.createElement(_texturedQuadrangle.default, {
            position: [
              0,
              0,
              0
            ],
            imageName: "floorboards.jpg",
            maskReference: "mask"
          }), /* @__PURE__ */ React.createElement(_texturedQuadrangle.default, {
            position: [
              -0.5,
              -0.5,
              -0.5
            ],
            imageName: "paving.jpg",
            maskReference: "mask"
          })), /* @__PURE__ */ React.createElement(_index.DesignCamera, null));
        });
      };
      var _default = tilingExample;
    }
  });

  // lib/example/simple.js
  var require_simple = __commonJS({
    "lib/example/simple.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var _colouredSquare = /* @__PURE__ */ _interop_require_default(require_colouredSquare());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var simpleExample = () => {
        const canvas = new _index.Canvas();
        return /* @__PURE__ */ React.createElement(_index.Scene, {
          canvas
        }, /* @__PURE__ */ React.createElement(_index.Part, null, /* @__PURE__ */ React.createElement(_colouredSquare.default, {
          colour: [
            0,
            0,
            1
          ]
        })), /* @__PURE__ */ React.createElement(_index.DesignCamera, null));
      };
      var _default = simpleExample;
    }
  });

  // lib/example/masking.js
  var require_masking2 = __commonJS({
    "lib/example/masking.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var _cube = /* @__PURE__ */ _interop_require_default(require_cube());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var maskingExample = () => {
        const canvas = new _index.Canvas();
        return /* @__PURE__ */ React.createElement(_index.Scene, {
          canvas
        }, /* @__PURE__ */ React.createElement(_index.Part, null, /* @__PURE__ */ React.createElement(_index.Mask, {
          reference: "quarter-sized-cube"
        }, /* @__PURE__ */ React.createElement(_cube.default, {
          scale: [
            1 / 4,
            1 / 4,
            1 / 4
          ]
        })), /* @__PURE__ */ React.createElement(_index.Mask, {
          reference: "half-sized-cube"
        }, /* @__PURE__ */ React.createElement(_cube.default, {
          scale: [
            1 / 2,
            1 / 2,
            1 / 2
          ],
          maskReference: "quarter-sized-cube"
        })), /* @__PURE__ */ React.createElement(_cube.default, {
          maskReference: "half-sized-cube"
        })), /* @__PURE__ */ React.createElement(_index.DesignCamera, null));
      };
      var _default = maskingExample;
    }
  });

  // lib/example/element/texturedTriangle.js
  var require_texturedTriangle = __commonJS({
    "lib/example/element/texturedTriangle.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return TexturedTriangle;
        }
      });
      var _index = require_index();
      var coordinates = [
        [
          0,
          0,
          0
        ],
        [
          1,
          0,
          0
        ],
        [
          0.5,
          1,
          0
        ]
      ];
      var indexes = [
        [
          0,
          1,
          2
        ]
      ];
      var defaultImageName = "stripes.jpg";
      var defaultTextureCoordinates = [
        [
          [
            0,
            0
          ],
          [
            1,
            0
          ],
          [
            0.5,
            1
          ]
        ]
      ];
      var TexturedTriangle = class _TexturedTriangle extends _index.TexturedCanvasElement {
        static fromProperties(properties) {
          const { imageName = defaultImageName, textureCoordinates = defaultTextureCoordinates } = properties, texturedTriangle = _index.TexturedCanvasElement.fromProperties(_TexturedTriangle, properties, coordinates, indexes, imageName, textureCoordinates);
          return texturedTriangle;
        }
      };
    }
  });

  // lib/example/element/side.js
  var require_side = __commonJS({
    "lib/example/element/side.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _texturedTriangle = /* @__PURE__ */ _interop_require_default(require_texturedTriangle());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Side = (properties) => /* @__PURE__ */ React.createElement(_texturedTriangle.default, {
        scale: [
          1,
          1 / Math.sqrt(2),
          1
        ],
        position: [
          -0.5,
          0,
          0.5
        ],
        rotations: [
          -45,
          0,
          0
        ]
      });
      var _default = Side;
    }
  });

  // lib/example/element/pyramid.js
  var require_pyramid = __commonJS({
    "lib/example/element/pyramid.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _side = /* @__PURE__ */ _interop_require_default(require_side());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var Pyramid = (properties) => [
        /* @__PURE__ */ React.createElement(_side.default, null),
        /* @__PURE__ */ React.createElement(_side.default, {
          rotations: [
            0,
            90,
            0
          ]
        }),
        /* @__PURE__ */ React.createElement(_side.default, {
          rotations: [
            0,
            180,
            0
          ]
        }),
        /* @__PURE__ */ React.createElement(_side.default, {
          rotations: [
            0,
            270,
            0
          ]
        })
      ];
      var _default = Pyramid;
    }
  });

  // lib/example/pyramid.js
  var require_pyramid2 = __commonJS({
    "lib/example/pyramid.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      Object.defineProperty(exports, "default", {
        enumerable: true,
        get: function() {
          return _default;
        }
      });
      var _index = require_index();
      var _pyramid = /* @__PURE__ */ _interop_require_default(require_pyramid());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var { preloadImageMap } = _index.preloadUtilities;
      var { host, imageMapURI, imageMapJSON } = globalThis;
      var pyramidExample = () => {
        preloadImageMap(host, imageMapURI, imageMapJSON, (imageMap, imageMapJSON2) => {
          const canvas = new _index.Canvas();
          return /* @__PURE__ */ React.createElement(_index.Scene, {
            canvas
          }, /* @__PURE__ */ React.createElement(_index.Part, {
            imageMap,
            imageMapJSON: imageMapJSON2
          }, /* @__PURE__ */ React.createElement(_pyramid.default, null)), /* @__PURE__ */ React.createElement(_index.GamingCamera, null));
        });
      };
      var _default = pyramidExample;
    }
  });

  // lib/example.js
  var require_example = __commonJS({
    "lib/example.js"(exports) {
      Object.defineProperty(exports, "__esModule", {
        value: true
      });
      require_xgl();
      var _cube = /* @__PURE__ */ _interop_require_default(require_cube2());
      var _tiling = /* @__PURE__ */ _interop_require_default(require_tiling());
      var _simple = /* @__PURE__ */ _interop_require_default(require_simple());
      var _masking = /* @__PURE__ */ _interop_require_default(require_masking2());
      var _pyramid = /* @__PURE__ */ _interop_require_default(require_pyramid2());
      function _interop_require_default(obj) {
        return obj && obj.__esModule ? obj : {
          default: obj
        };
      }
      var example = window.location.search.substring(1);
      switch (example) {
        case "cube":
          (0, _cube.default)();
          break;
        case "tiling":
          (0, _tiling.default)();
          break;
        case "simple":
          (0, _simple.default)();
          break;
        case "masking":
          (0, _masking.default)();
          break;
        case "pyramid":
          (0, _pyramid.default)();
          break;
      }
    }
  });
  require_example();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL2NvbnN0YW50cy5qcyIsICJub2RlX21vZHVsZXMvbmVjZXNzYXJ5L3NyYy9sZXZlbHMuanMiLCAibm9kZV9tb2R1bGVzL25lY2Vzc2FyeS9zcmMvbWV0aG9kcy5qcyIsICJub2RlX21vZHVsZXMvbmVjZXNzYXJ5L3NyYy9oZWFkZXJzLmpzIiwgIm5vZGVfbW9kdWxlcy9uZWNlc3Nhcnkvc3JjL2tleUNvZGVzLmpzIiwgIm5vZGVfbW9kdWxlcy9uZWNlc3Nhcnkvc3JjL2VuY29kaW5ncy5qcyIsICJub2RlX21vZHVsZXMvbmVjZXNzYXJ5L3NyYy9qc29uVHlwZXMuanMiLCAibm9kZV9tb2R1bGVzL25lY2Vzc2FyeS9zcmMvY2hhcmFjdGVycy5qcyIsICJub2RlX21vZHVsZXMvbmVjZXNzYXJ5L3NyYy9zdGF0dXNDb2Rlcy5qcyIsICJub2RlX21vZHVsZXMvbmVjZXNzYXJ5L3NyYy9jb250ZW50VHlwZXMuanMiLCAibm9kZV9tb2R1bGVzL25lY2Vzc2FyeS9zcmMvc3RhdHVzTWVzc2FnZXMuanMiLCAibm9kZV9tb2R1bGVzL25lY2Vzc2FyeS9zcmMvY29uc3RhbnRzLmpzIiwgIm5vZGVfbW9kdWxlcy9uZWNlc3Nhcnkvc3JjL3V0aWxpdGllcy9hcnJheS5qcyIsICJub2RlX21vZHVsZXMvbmVjZXNzYXJ5L3NyYy91dGlsaXRpZXMvcGF0aC5qcyIsICJub2RlX21vZHVsZXMvbmVjZXNzYXJ5L3NyYy91dGlsaXRpZXMvanNvbi5qcyIsICJub2RlX21vZHVsZXMvbmVjZXNzYXJ5L3NyYy91dGlsaXRpZXMvaHR0cC5qcyIsICJub2RlX21vZHVsZXMvbmVjZXNzYXJ5L3NyYy91dGlsaXRpZXMvc3RyaW5nLmpzIiwgIm5vZGVfbW9kdWxlcy9uZWNlc3Nhcnkvc3JjL3V0aWxpdGllcy92ZXJzaW9uLmpzIiwgIm5vZGVfbW9kdWxlcy9uZWNlc3Nhcnkvc3JjL3V0aWxpdGllcy9hc3luY2hyb25vdXMuanMiLCAibm9kZV9tb2R1bGVzL25lY2Vzc2FyeS9zcmMvdXRpbGl0aWVzL2FqYXguanMiLCAibm9kZV9tb2R1bGVzL25lY2Vzc2FyeS9zcmMvYnJvd3Nlci5qcyIsICJzcmMvdXRpbGl0aWVzL2FycmF5LmpzIiwgInNyYy9lbGVtZW50LmpzIiwgInNyYy9tYXRocy92ZWN0b3IuanMiLCAic3JjL3ByaW1pdGl2ZS9lZGdlLmpzIiwgInNyYy91dGlsaXRpZXMvbWlkUG9pbnQuanMiLCAic3JjL3ByaW1pdGl2ZS9lZGdlL21hc2tpbmcuanMiLCAic3JjL2RlZmF1bHRzLmpzIiwgInNyYy91dGlsaXRpZXMvYXBwcm94aW1hdGUuanMiLCAic3JjL3V0aWxpdGllcy9hbmdsZS5qcyIsICJzcmMvdXRpbGl0aWVzL3F1YXRlcm5pb24uanMiLCAic3JjL3V0aWxpdGllcy9yb3RhdGlvbi5qcyIsICJzcmMvdXRpbGl0aWVzL2ludGVyc2VjdGlvbi5qcyIsICJzcmMvcHJpbWl0aXZlL3ZlcnRpY2FsTGluZS5qcyIsICJzcmMvdXRpbGl0aWVzL3ZlcnRpY2VzLmpzIiwgInNyYy9wcmltaXRpdmUvbWFza2luZ0ZhY2V0LmpzIiwgInNyYy9tYXRocy9tYXRyaXguanMiLCAic3JjL3V0aWxpdGllcy9tYXRyaXguanMiLCAic3JjL3V0aWxpdGllcy90cmFuc2Zvcm0uanMiLCAic3JjL2VsZW1lbnQvbWFzay5qcyIsICJzcmMvdXRpbGl0aWVzL2VsZW1lbnQuanMiLCAic3JjL2VsZW1lbnQvY2FudmFzLmpzIiwgInNyYy9lbGVtZW50L2NhbnZhcy9mdW5jdGlvbi5qcyIsICJzcmMvdXRpbGl0aWVzL2VsZW1lbnRzLmpzIiwgInNyYy9yZWFjdC5qcyIsICJzcmMveGdsLmpzIiwgInNyYy9taXhpbnMvZGVwdGguanMiLCAic3JjL2Vycm9ycy5qcyIsICJzcmMvbWl4aW5zL3NoYWRlci5qcyIsICJzcmMvbWl4aW5zL2J1ZmZlci5qcyIsICJzcmMvbWl4aW5zL2NvbG91ci5qcyIsICJzcmMvbWl4aW5zL21hdHJpeC5qcyIsICJzcmMvbWl4aW5zL3RleHR1cmUuanMiLCAic3JjL21peGlucy9wcm9ncmFtLmpzIiwgInNyYy9taXhpbnMvYmxlbmRpbmcuanMiLCAic3JjL21peGlucy9sb2NhdGlvbi5qcyIsICJzcmMvY2FudmFzLmpzIiwgInNyYy9yZW5kZXJlci5qcyIsICJzcmMvcmVuZGVyZXIvZGF0YS5qcyIsICJzcmMvcmVuZGVyZXIvZGF0YS9jb2xvdXIuanMiLCAic3JjL3JlbmRlcmVyL3NvdXJjZS9saWdodGluZy5qcyIsICJzcmMvcmVuZGVyZXIvc291cmNlL3Bvc2l0aW9uLmpzIiwgInNyYy9yZW5kZXJlci9zb3VyY2UvY29sb3VyL3ZlcnRleFNoYWRlci5qcyIsICJzcmMvcmVuZGVyZXIvc291cmNlL2NvbG91ci9mcmFnbWVudFNoYWRlci5qcyIsICJzcmMvcmVuZGVyZXIvYnVmZmVycy5qcyIsICJzcmMvcmVuZGVyZXIvYnVmZmVycy9jb2xvdXIuanMiLCAic3JjL3JlbmRlcmVyL2xvY2F0aW9ucy91bmlmb3JtLmpzIiwgInNyYy9yZW5kZXJlci9sb2NhdGlvbnMvY29sb3VyL3VuaWZvcm0uanMiLCAic3JjL3JlbmRlcmVyL2xvY2F0aW9ucy9hdHRyaWJ1dGUuanMiLCAic3JjL3JlbmRlcmVyL2xvY2F0aW9ucy9jb2xvdXIvYXR0cmlidXRlLmpzIiwgInNyYy9yZW5kZXJlci9jb2xvdXIuanMiLCAic3JjL3JlbmRlcmVyL3NvdXJjZS90ZXh0dXJlL3ZlcnRleFNoYWRlci5qcyIsICJzcmMvcmVuZGVyZXIvZGF0YS90ZXh0dXJlLmpzIiwgInNyYy9yZW5kZXJlci9zb3VyY2UvdGV4dHVyZS9mcmFnbWVudFNoYWRlci5qcyIsICJzcmMvcmVuZGVyZXIvYnVmZmVycy90ZXh0dXJlLmpzIiwgInNyYy9yZW5kZXJlci9sb2NhdGlvbnMvdGV4dHVyZS91bmlmb3JtLmpzIiwgInNyYy9yZW5kZXJlci9sb2NhdGlvbnMvdGV4dHVyZS9hdHRyaWJ1dGUuanMiLCAic3JjL3JlbmRlcmVyL3RleHR1cmUuanMiLCAic3JjL3JlbmRlcmVyL3RleHR1cmUvaW1hZ2VzLmpzIiwgInNyYy9yZW5kZXJlci90ZXh0dXJlL2ltYWdlTWFwLmpzIiwgInNyYy9lbGVtZW50L3BhcnQuanMiLCAic3JjL2VsZW1lbnQvY2FtZXJhLmpzIiwgInNyYy9ldmVudFR5cGVzLmpzIiwgInNyYy9taXNjZWxsYW5lb3VzL2tleUV2ZW50cy5qcyIsICJzcmMvbWlzY2VsbGFuZW91cy9tb3VzZUV2ZW50cy5qcyIsICJzcmMvbWlzY2VsbGFuZW91cy91c2VySW5wdXQuanMiLCAic3JjL2VsZW1lbnQvc2NlbmUuanMiLCAic3JjL3V0aWxpdGllcy9vZmZzZXRzLmpzIiwgInNyYy9taXNjZWxsYW5lb3VzL3Bhbi5qcyIsICJzcmMvbWlzY2VsbGFuZW91cy90aWx0LmpzIiwgInNyYy91dGlsaXRpZXMvbG9jYWxTdG9yYWdlLmpzIiwgInNyYy9lbGVtZW50L2NhbWVyYS9nYW1pbmcuanMiLCAic3JjL21pc2NlbGxhbmVvdXMvem9vbS5qcyIsICJzcmMvZWxlbWVudC9jYW1lcmEvZGVzaWduLmpzIiwgInNyYy91dGlsaXRpZXMvcHJlbG9hZC5qcyIsICJzcmMvcHJpbWl0aXZlL25vcm1hbC5qcyIsICJzcmMvcHJpbWl0aXZlL3ZlcnRleC5qcyIsICJzcmMvdXRpbGl0aWVzL2ZhY2V0LmpzIiwgInNyYy9wcmltaXRpdmUvZmFjZXQuanMiLCAic3JjL3ByaW1pdGl2ZS9mYWNldC9jb2xvdXJlZC5qcyIsICJzcmMvZWxlbWVudC9jYW52YXMvY29sb3VyZWQuanMiLCAic3JjL3V0aWxpdGllcy90ZXh0dXJlLmpzIiwgInNyYy9wcmltaXRpdmUvZmFjZXQvdGV4dHVyZWQuanMiLCAic3JjL2VsZW1lbnQvY2FudmFzL3RleHR1cmVkLmpzIiwgInNyYy9pbmRleC5qcyIsICJzcmMvZXhhbXBsZS9lbGVtZW50L2NvbG91cmVkU3F1YXJlLmpzIiwgInNyYy9leGFtcGxlL2VsZW1lbnQvZmFjZS5qcyIsICJzcmMvZXhhbXBsZS9lbGVtZW50L2N1YmUuanMiLCAic3JjL2V4YW1wbGUvY3ViZS5qcyIsICJzcmMvZXhhbXBsZS9lbGVtZW50L3RleHR1cmVkUXVhZHJhbmdsZS5qcyIsICJzcmMvZXhhbXBsZS90aWxpbmcuanMiLCAic3JjL2V4YW1wbGUvc2ltcGxlLmpzIiwgInNyYy9leGFtcGxlL21hc2tpbmcuanMiLCAic3JjL2V4YW1wbGUvZWxlbWVudC90ZXh0dXJlZFRyaWFuZ2xlLmpzIiwgInNyYy9leGFtcGxlL2VsZW1lbnQvc2lkZS5qcyIsICJzcmMvZXhhbXBsZS9lbGVtZW50L3B5cmFtaWQuanMiLCAic3JjL2V4YW1wbGUvcHlyYW1pZC5qcyIsICJzcmMvZXhhbXBsZS5qcyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBXRUJHTCA9IFwid2ViZ2xcIjtcbmV4cG9ydCBjb25zdCBXSURUSCA9IFwid2lkdGhcIjtcbmV4cG9ydCBjb25zdCBIRUlHSFQgPSBcImhlaWdodFwiO1xuZXhwb3J0IGNvbnN0IENBTlZBUyA9IFwiY2FudmFzXCI7XG5leHBvcnQgY29uc3QgU1RSSU5HID0gXCJzdHJpbmdcIjtcbmV4cG9ydCBjb25zdCBGVU5DVElPTiA9IFwiZnVuY3Rpb25cIjtcbmV4cG9ydCBjb25zdCBBTk9OWU1PVVMgPSBcImFub255bW91c1wiO1xuZXhwb3J0IGNvbnN0IEdBTUlOR19DQU1FUkEgPSBcImdhbWluZ19jYW1lcmFcIjtcbmV4cG9ydCBjb25zdCBERVNJR05fQ0FNRVJBID0gXCJkZXNpZ25fY2FtZXJhXCI7XG5leHBvcnQgY29uc3QgVkVSVElDRVNfTEVOR1RIID0gMztcbmV4cG9ydCBjb25zdCBNSU5JTVVNX0RJU1RBTkNFID0gMTtcbmV4cG9ydCBjb25zdCBJTlZFUlRfTVVMVElQTElFUiA9IC0xO1xuZXhwb3J0IGNvbnN0IEFOR0xFU19NVUxUSVBMSUVSID0gMC4wMTtcbmV4cG9ydCBjb25zdCBNT1VTRV9XSEVFTF9ERUxUQV9NVUxUSVBMSUVSID0gMC4yNTtcbmV4cG9ydCBjb25zdCBERUdSRUVTX1RPX1JBRElBTlNfTVVMVElQTElFUiA9IE1hdGguUEkgLyAxODA7XG5leHBvcnQgY29uc3QgRVhUX1RFWFRVUkVfRklMVEVSX0FOSVNPVFJPUElDID0gXCJFWFRfdGV4dHVyZV9maWx0ZXJfYW5pc290cm9waWNcIjtcbmV4cG9ydCBjb25zdCBNT1pfRVhUX1RFWFRVUkVfRklMVEVSX0FOSVNPVFJPUElDID0gXCJNT1pfRVhUX3RleHR1cmVfZmlsdGVyX2FuaXNvdHJvcGljXCI7XG5leHBvcnQgY29uc3QgV0VCS0lUX0VYVF9URVhUVVJFX0ZJTFRFUl9BTklTT1RST1BJQyA9IFwiV0VCS0lUX0VYVF90ZXh0dXJlX2ZpbHRlcl9hbmlzb3Ryb3BpY1wiO1xuZXhwb3J0IGNvbnN0IFJFTEFUSVZFX01PVVNFX0NPT1JESU5BVEVTX01VTFRJUExJRVIgPSAwLjAyNTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZXhwb3J0IGNvbnN0IFRSQUNFX0xFVkVMID0gXCJ0cmFjZVwiO1xuZXhwb3J0IGNvbnN0IERFQlVHX0xFVkVMID0gXCJkZWJ1Z1wiO1xuZXhwb3J0IGNvbnN0IElORk9fTEVWRUwgPSBcImluZm9cIjtcbmV4cG9ydCBjb25zdCBXQVJOSU5HX0xFVkVMID0gXCJ3YXJuaW5nXCI7XG5leHBvcnQgY29uc3QgRVJST1JfTEVWRUwgPSBcImVycm9yXCI7XG5leHBvcnQgY29uc3QgRkFUQUxfTEVWRUwgPSBcImZhdGFsXCI7XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgVFJBQ0VfTEVWRUwsXG4gIERFQlVHX0xFVkVMLFxuICBJTkZPX0xFVkVMLFxuICBXQVJOSU5HX0xFVkVMLFxuICBFUlJPUl9MRVZFTCxcbiAgRkFUQUxfTEVWRUxcbn07XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBHRVRfTUVUSE9EID0gXCJHRVRcIjtcbmV4cG9ydCBjb25zdCBQVVRfTUVUSE9EID0gXCJQVVRcIjtcbmV4cG9ydCBjb25zdCBQT1NUX01FVEhPRCA9IFwiUE9TVFwiO1xuZXhwb3J0IGNvbnN0IFBBVENIX01FVEhPRCA9IFwiUEFUQ0hcIjtcbmV4cG9ydCBjb25zdCBERUxFVEVfTUVUSE9EID0gXCJERUxFVEVcIjtcbmV4cG9ydCBjb25zdCBPUFRJT05TX01FVEhPRCA9IFwiT1BUSU9OU1wiO1xuXG5leHBvcnQgZGVmYXVsdCB7XG4gIEdFVF9NRVRIT0QsXG4gIFBVVF9NRVRIT0QsXG4gIFBPU1RfTUVUSE9ELFxuICBQQVRDSF9NRVRIT0QsXG4gIERFTEVURV9NRVRIT0QsXG4gIE9QVElPTlNfTUVUSE9EXG59O1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5leHBvcnQgY29uc3QgUFJBR01BX0hFQURFUiA9IFwicHJhZ21hXCI7XG5leHBvcnQgY29uc3QgQUNDRVBUX0hFQURFUiA9IFwiYWNjZXB0XCI7XG5leHBvcnQgY29uc3QgTE9DQVRJT05fSEVBREVSID0gXCJsb2NhdGlvblwiO1xuZXhwb3J0IGNvbnN0IFNFVF9DT09LSUVfSEVBREVSID0gXCJzZXQtY29va2llXCI7XG5leHBvcnQgY29uc3QgVVNFUl9BR0VOVF9IRUFERVIgPSBcInVzZXItYWdlbnRcIjtcbmV4cG9ydCBjb25zdCBDT05URU5UX1RZUEVfSEVBREVSID0gXCJjb250ZW50LXR5cGVcIjtcbmV4cG9ydCBjb25zdCBBVVRIT1JJWkFUSU9OX0hFQURFUiA9IFwiYXV0aG9yaXphdGlvblwiO1xuZXhwb3J0IGNvbnN0IENBQ0hFX0NPTlRST0xfSEVBREVSID0gXCJjYWNoZS1jb250cm9sXCI7XG5leHBvcnQgY29uc3QgQ09OVEVOVF9MRU5HVEhfSEVBREVSID0gXCJjb250ZW50LWxlbmd0aFwiO1xuZXhwb3J0IGNvbnN0IFRSQU5TRkVSX0VOQ09ESU5HX0hFQURFUiA9IFwidHJhbnNmZXItZW5jb2RpbmdcIjtcbmV4cG9ydCBjb25zdCBDT05URU5UX0RJU1BPU0lUSU9OX0hFQURFUiA9IFwiY29udGVudC1kaXNwb3NpdGlvblwiO1xuZXhwb3J0IGNvbnN0IEFDQ0VTU19DT05UUk9MX0FMTE9XX09SSUdJTl9IRUFERVIgPSBcImFjY2Vzcy1jb250cm9sLWFsbG93LW9yaWdpblwiO1xuZXhwb3J0IGNvbnN0IEFDQ0VTU19DT05UUk9MX0FMTE9XX01FVEhPRFNfSEVBREVSID0gXCJhY2Nlc3MtY29udHJvbC1hbGxvdy1tZXRob2RzXCI7XG5leHBvcnQgY29uc3QgQUNDRVNTX0NPTlRST0xfQUxMT1dfSEVBREVSU19IRUFERVIgPSBcImFjY2Vzcy1jb250cm9sLWFsbG93LWhlYWRlcnNcIjtcbmV4cG9ydCBjb25zdCBBQ0NFU1NfQ09OVFJPTF9SRVFVRVNUX01FVEhPRF9IRUFERVIgPSBcImFjY2Vzcy1jb250cm9sLXJlcXVlc3QtbWV0aG9kXCI7XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgUFJBR01BX0hFQURFUixcbiAgQUNDRVBUX0hFQURFUixcbiAgTE9DQVRJT05fSEVBREVSLFxuICBTRVRfQ09PS0lFX0hFQURFUixcbiAgVVNFUl9BR0VOVF9IRUFERVIsXG4gIENPTlRFTlRfVFlQRV9IRUFERVIsXG4gIEFVVEhPUklaQVRJT05fSEVBREVSLFxuICBDQUNIRV9DT05UUk9MX0hFQURFUixcbiAgQ09OVEVOVF9MRU5HVEhfSEVBREVSLFxuICBUUkFOU0ZFUl9FTkNPRElOR19IRUFERVIsXG4gIENPTlRFTlRfRElTUE9TSVRJT05fSEVBREVSLFxuICBBQ0NFU1NfQ09OVFJPTF9BTExPV19PUklHSU5fSEVBREVSLFxuICBBQ0NFU1NfQ09OVFJPTF9BTExPV19NRVRIT0RTX0hFQURFUixcbiAgQUNDRVNTX0NPTlRST0xfQUxMT1dfSEVBREVSU19IRUFERVIsXG4gIEFDQ0VTU19DT05UUk9MX1JFUVVFU1RfTUVUSE9EX0hFQURFUlxufTsiLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBUQUJfS0VZX0NPREUgPSA5O1xuZXhwb3J0IGNvbnN0IFNISUZUX0tFWV9DT0RFID0gMTY7XG5leHBvcnQgY29uc3QgRU5URVJfS0VZX0NPREUgPSAxMztcbmV4cG9ydCBjb25zdCBFU0NBUEVfS0VZX0NPREUgPSAyNztcbmV4cG9ydCBjb25zdCBERUxFVEVfS0VZX0NPREUgPSA0NjtcbmV4cG9ydCBjb25zdCBCQUNLU1BBQ0VfS0VZX0NPREUgPSA4O1xuZXhwb3J0IGNvbnN0IEFSUk9XX1VQX0tFWV9DT0RFID0gMzg7XG5leHBvcnQgY29uc3QgQVJST1dfRE9XTl9LRVlfQ09ERSA9IDQwO1xuZXhwb3J0IGNvbnN0IEFSUk9XX0xFRlRfS0VZX0NPREUgPSAzNztcbmV4cG9ydCBjb25zdCBBUlJPV19SSUdIVF9LRVlfQ09ERSA9IDM5O1xuXG5leHBvcnQgZGVmYXVsdCB7XG4gIFRBQl9LRVlfQ09ERSxcbiAgU0hJRlRfS0VZX0NPREUsXG4gIEVOVEVSX0tFWV9DT0RFLFxuICBFU0NBUEVfS0VZX0NPREUsXG4gIERFTEVURV9LRVlfQ09ERSxcbiAgQkFDS1NQQUNFX0tFWV9DT0RFLFxuICBBUlJPV19VUF9LRVlfQ09ERSxcbiAgQVJST1dfRE9XTl9LRVlfQ09ERSxcbiAgQVJST1dfTEVGVF9LRVlfQ09ERSxcbiAgQVJST1dfUklHSFRfS0VZX0NPREVcbn07XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBVVEY4X0VOQ09ESU5HID0gXCJ1dGY4XCI7XG5leHBvcnQgY29uc3QgVVRGXzhfRU5DT0RJTkcgPSBcInV0Zi04XCI7XG5leHBvcnQgY29uc3QgQkFTRTY0X0VOQ09ESU5HID0gXCJiYXNlNjRcIjtcblxuZXhwb3J0IGRlZmF1bHQge1xuICBVVEY4X0VOQ09ESU5HLFxuICBVVEZfOF9FTkNPRElORyxcbiAgQkFTRTY0X0VOQ09ESU5HXG59O1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5leHBvcnQgY29uc3QgQVJSQVlfSlNPTl9UWVBFID0gXCJhcnJheVwiO1xuZXhwb3J0IGNvbnN0IE9CSkVDVF9KU09OX1RZUEUgPSBcIm9iamVjdFwiO1xuZXhwb3J0IGNvbnN0IFNUUklOR19KU09OX1RZUEUgPSBcInN0cmluZ1wiO1xuZXhwb3J0IGNvbnN0IE5VTUJFUl9KU09OX1RZUEUgPSBcIm51bWJlclwiO1xuZXhwb3J0IGNvbnN0IEJPT0xFQU5fSlNPTl9UWVBFID0gXCJib29sZWFuXCI7XG5leHBvcnQgY29uc3QgUFJJTUlUSVZFX0pTT05fVFlQRSA9IFwicHJpbWl0aXZlXCI7XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgQVJSQVlfSlNPTl9UWVBFLFxuICBPQkpFQ1RfSlNPTl9UWVBFLFxuICBTVFJJTkdfSlNPTl9UWVBFLFxuICBOVU1CRVJfSlNPTl9UWVBFLFxuICBCT09MRUFOX0pTT05fVFlQRSxcbiAgUFJJTUlUSVZFX0pTT05fVFlQRVxufTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZXhwb3J0IGNvbnN0IFVQX0NIQVJBQ1RFUiA9IFwiXHUwMDFCW0FcIjtcbmV4cG9ydCBjb25zdCBFVFhfQ0hBUkFDVEVSID0gXCJcXHUwMDAzXCI7XG5leHBvcnQgY29uc3QgQkFSX0NIQVJBQ1RFUiA9IFwifFwiO1xuZXhwb3J0IGNvbnN0IEhBVF9DSEFSQUNURVIgPSBcIl5cIjtcbmV4cG9ydCBjb25zdCBQTFVTX0NIQVJBQ1RFUiA9IFwiK1wiO1xuZXhwb3J0IGNvbnN0IERBU0hfQ0hBUkFDVEVSID0gXCItXCI7XG5leHBvcnQgY29uc3QgRE9XTl9DSEFSQUNURVIgPSBcIlx1MDAxQltCXCI7XG5leHBvcnQgY29uc3QgTEVGVF9DSEFSQUNURVIgPSBcIlx1MDAxQltEXCI7XG5leHBvcnQgY29uc3QgUklHSFRfQ0hBUkFDVEVSID0gXCJcdTAwMUJbQ1wiO1xuZXhwb3J0IGNvbnN0IFNQQUNFX0NIQVJBQ1RFUiA9IFwiIFwiO1xuZXhwb3J0IGNvbnN0IENPTU1BX0NIQVJBQ1RFUiA9IFwiLFwiO1xuZXhwb3J0IGNvbnN0IENPTE9OX0NIQVJBQ1RFUiA9IFwiOlwiO1xuZXhwb3J0IGNvbnN0IFBFUklPRF9DSEFSQUNURVIgPSBcIi5cIjtcbmV4cG9ydCBjb25zdCBET0xMQVJfQ0hBUkFDVEVSID0gXCIkXCI7XG5leHBvcnQgY29uc3QgQ1RSTF9DX0NIQVJBQ1RFUiA9IFwiXkNcIjtcbmV4cG9ydCBjb25zdCBFU0NBUEVfQ0hBUkFDVEVSID0gXCJcXHUwMDFiXCI7XG5leHBvcnQgY29uc3QgQVNURVJJU0tfQ0hBUkFDVEVSID0gXCIqXCI7XG5leHBvcnQgY29uc3QgV0lMRENBUkRfQ0hBUkFDVEVSID0gXCIqXCI7XG5leHBvcnQgY29uc3QgQkFDS1RJQ0tfREVMSU1JVEVSID0gXCJgXCI7XG5leHBvcnQgY29uc3QgTkVXX0xJTkVfQ0hBUkFDVEVSID0gXCJcXG5cIjtcbmV4cG9ydCBjb25zdCBBTVBFUlNBTkRfQ0hBUkFDVEVSID0gXCImXCI7XG5leHBvcnQgY29uc3QgQkFDS1NMQVNIX0NIQVJBQ1RFUiA9IFwiXFxcXFwiO1xuZXhwb3J0IGNvbnN0IEJBQ0tTUEFDRV9DSEFSQUNURVIgPSBTdHJpbmcuZnJvbUNoYXJDb2RlKDEyNyk7XG5leHBvcnQgY29uc3QgUVVFU1RJT05fTUFSS19DSEFSQUNURVIgPSBcIj9cIjtcbmV4cG9ydCBjb25zdCBGT1JXQVJEX1NMQVNIX0NIQVJBQ1RFUiA9IFwiL1wiO1xuZXhwb3J0IGNvbnN0IE9QRU5JTkdfQlJBQ0tFVF9DSEFSQUNURVIgPSBcIihcIjtcbmV4cG9ydCBjb25zdCBDTE9TSU5HX0JSQUNLRVRfQ0hBUkFDVEVSID0gXCIpXCI7XG5leHBvcnQgY29uc3QgQ0FSUklBR0VfUkVUVVJOX0NIQVJBQ1RFUiA9IFwiXFxyXCI7XG5leHBvcnQgY29uc3QgRVhDTEFNQVRJT05fTUFSS19DSEFSQUNURVIgPSBcIiFcIjtcbmV4cG9ydCBjb25zdCBPUEVOSU5HX0NVUkxZX0JSQUNLRVRfQ0hBUkFDVEVSID0gXCJ7XCI7XG5leHBvcnQgY29uc3QgQ0xPU0lOR19DVVJMWV9CUkFDS0VUX0NIQVJBQ1RFUiA9IFwifVwiO1xuZXhwb3J0IGNvbnN0IE9QRU5JTkdfU1FVQVJFX0JSQUNLRVRfQ0hBUkFDVEVSID0gXCJbXCI7XG5leHBvcnQgY29uc3QgQ0xPU0lOR19TUVVBUkVfQlJBQ0tFVF9DSEFSQUNURVIgPSBcIl1cIjtcblxuZXhwb3J0IGRlZmF1bHQge1xuICBVUF9DSEFSQUNURVIsXG4gIEVUWF9DSEFSQUNURVIsXG4gIEJBUl9DSEFSQUNURVIsXG4gIEhBVF9DSEFSQUNURVIsXG4gIFBMVVNfQ0hBUkFDVEVSLFxuICBEQVNIX0NIQVJBQ1RFUixcbiAgRE9XTl9DSEFSQUNURVIsXG4gIExFRlRfQ0hBUkFDVEVSLFxuICBSSUdIVF9DSEFSQUNURVIsXG4gIFNQQUNFX0NIQVJBQ1RFUixcbiAgQ09NTUFfQ0hBUkFDVEVSLFxuICBDT0xPTl9DSEFSQUNURVIsXG4gIFBFUklPRF9DSEFSQUNURVIsXG4gIERPTExBUl9DSEFSQUNURVIsXG4gIENUUkxfQ19DSEFSQUNURVIsXG4gIEVTQ0FQRV9DSEFSQUNURVIsXG4gIEFTVEVSSVNLX0NIQVJBQ1RFUixcbiAgV0lMRENBUkRfQ0hBUkFDVEVSLFxuICBCQUNLVElDS19ERUxJTUlURVIsXG4gIE5FV19MSU5FX0NIQVJBQ1RFUixcbiAgQU1QRVJTQU5EX0NIQVJBQ1RFUixcbiAgQkFDS1NMQVNIX0NIQVJBQ1RFUixcbiAgQkFDS1NQQUNFX0NIQVJBQ1RFUixcbiAgUVVFU1RJT05fTUFSS19DSEFSQUNURVIsXG4gIEZPUldBUkRfU0xBU0hfQ0hBUkFDVEVSLFxuICBPUEVOSU5HX0JSQUNLRVRfQ0hBUkFDVEVSLFxuICBDTE9TSU5HX0JSQUNLRVRfQ0hBUkFDVEVSLFxuICBDQVJSSUFHRV9SRVRVUk5fQ0hBUkFDVEVSLFxuICBFWENMQU1BVElPTl9NQVJLX0NIQVJBQ1RFUixcbiAgT1BFTklOR19DVVJMWV9CUkFDS0VUX0NIQVJBQ1RFUixcbiAgQ0xPU0lOR19DVVJMWV9CUkFDS0VUX0NIQVJBQ1RFUixcbiAgT1BFTklOR19TUVVBUkVfQlJBQ0tFVF9DSEFSQUNURVIsXG4gIENMT1NJTkdfU1FVQVJFX0JSQUNLRVRfQ0hBUkFDVEVSXG59O1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5leHBvcnQgY29uc3QgWkVST18wX1NUQVRVU19DT0RFID0gMDtcbmV4cG9ydCBjb25zdCBPS18yMDBfU1RBVFVTX0NPREUgPSAyMDA7XG5leHBvcnQgY29uc3QgRk9VTkRfMzAyX1NUQVRVU19DT0RFID0gMzAyO1xuZXhwb3J0IGNvbnN0IENSRUFURURfMjAxX1NUQVRVU19DT0RFID0gMjAxO1xuZXhwb3J0IGNvbnN0IENPTkZMSUNUXzQwOV9TVEFUVVNfQ09ERSA9IDQwOTtcbmV4cG9ydCBjb25zdCBTRUVfT1RIRVJfMzAzX1NUQVRVU19DT0RFID0gMzAzO1xuZXhwb3J0IGNvbnN0IEZPUkJJRERFTl80MDNfU1RBVFVTX0NPREUgPSA0MDM7XG5leHBvcnQgY29uc3QgTk9UX0ZPVU5EXzQwNF9TVEFUVVNfQ09ERSA9IDQwNDtcbmV4cG9ydCBjb25zdCBOT19DT05URU5UXzIwNF9TVEFUVVNfQ09ERSA9IDIwNDtcbmV4cG9ydCBjb25zdCBCQURfR0FURVdBWV81MDJfU1RBVFVTX0NPREUgPSA1MDI7XG5leHBvcnQgY29uc3QgQkFEX1JFUVVFU1RfNDAwX1NUQVRVU19DT0RFID0gNDAwO1xuZXhwb3J0IGNvbnN0IFVOQVVUSE9SSVpFRF80MDFfU1RBVFVTX0NPREUgPSA0MDE7XG5leHBvcnQgY29uc3QgTk9UX0FDQ0VQVEFCTEVfNDA2X1NUQVRVU19DT0RFID0gNDA2O1xuZXhwb3J0IGNvbnN0IFJFUVVFU1RfVElNRU9VVF80MDhfU1RBVFVTX0NPREUgPSA0MDg7XG5leHBvcnQgY29uc3QgVE9PX01BTllfUkVRVUVTVFNfNDI5X1NUQVRVU19DT0RFID0gNDI5O1xuZXhwb3J0IGNvbnN0IE1FVEhPRF9OT1RfQUxMT1dFRF80MDVfU1RBVFVTX0NPREUgPSA0MDU7XG5leHBvcnQgY29uc3QgU0VSVklDRV9VTkFWQUlMQUJMRV81MDNfU1RBVFVTX0NPREUgPSA1MDM7XG5leHBvcnQgY29uc3QgVU5QUk9DRVNTQUJMRV9FTlRJVFlfNDIyX1NUQVRVU19DT0RFID0gNDIyO1xuZXhwb3J0IGNvbnN0IElOVEVSTkFMX1NFUlZFUl9FUlJPUl81MDBfU1RBVFVTX0NPREUgPSA1MDA7XG5cblxuZXhwb3J0IGRlZmF1bHQge1xuICBaRVJPXzBfU1RBVFVTX0NPREUsXG4gIE9LXzIwMF9TVEFUVVNfQ09ERSxcbiAgRk9VTkRfMzAyX1NUQVRVU19DT0RFLFxuICBDUkVBVEVEXzIwMV9TVEFUVVNfQ09ERSxcbiAgQ09ORkxJQ1RfNDA5X1NUQVRVU19DT0RFLFxuICBTRUVfT1RIRVJfMzAzX1NUQVRVU19DT0RFLFxuICBGT1JCSURERU5fNDAzX1NUQVRVU19DT0RFLFxuICBOT1RfRk9VTkRfNDA0X1NUQVRVU19DT0RFLFxuICBOT19DT05URU5UXzIwNF9TVEFUVVNfQ09ERSxcbiAgQkFEX0dBVEVXQVlfNTAyX1NUQVRVU19DT0RFLFxuICBCQURfUkVRVUVTVF80MDBfU1RBVFVTX0NPREUsXG4gIFVOQVVUSE9SSVpFRF80MDFfU1RBVFVTX0NPREUsXG4gIE5PVF9BQ0NFUFRBQkxFXzQwNl9TVEFUVVNfQ09ERSxcbiAgUkVRVUVTVF9USU1FT1VUXzQwOF9TVEFUVVNfQ09ERSxcbiAgVE9PX01BTllfUkVRVUVTVFNfNDI5X1NUQVRVU19DT0RFLFxuICBNRVRIT0RfTk9UX0FMTE9XRURfNDA1X1NUQVRVU19DT0RFLFxuICBTRVJWSUNFX1VOQVZBSUxBQkxFXzUwM19TVEFUVVNfQ09ERSxcbiAgVU5QUk9DRVNTQUJMRV9FTlRJVFlfNDIyX1NUQVRVU19DT0RFLFxuICBJTlRFUk5BTF9TRVJWRVJfRVJST1JfNTAwX1NUQVRVU19DT0RFXG59O1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5leHBvcnQgY29uc3QgSU1BR0VfUE5HX0NPTlRFTlRfVFlQRSA9IFwiaW1hZ2UvcG5nXCI7XG5leHBvcnQgY29uc3QgSU1BR0VfU1ZHX0NPTlRFTlRfVFlQRSA9IFwiaW1hZ2Uvc3ZnK3htbFwiO1xuZXhwb3J0IGNvbnN0IElNQUdFX0pQRUdfQ09OVEVOVF9UWVBFID0gXCJpbWFnZS9qcGVnXCI7XG5leHBvcnQgY29uc3QgSU1BR0VfSUNPTl9DT05URU5UX1RZUEUgPSBcImltYWdlL3gtaWNvblwiO1xuZXhwb3J0IGNvbnN0IFRFWFRfQ1NTX0NPTlRFTlRfVFlQRSA9IFwidGV4dC9jc3NcIjtcbmV4cG9ydCBjb25zdCBURVhUX0hUTUxfQ09OVEVOVF9UWVBFID0gXCJ0ZXh0L2h0bWxcIjtcbmV4cG9ydCBjb25zdCBURVhUX1BMQUlOX0NPTlRFTlRfVFlQRSA9IFwidGV4dC9wbGFpblwiO1xuZXhwb3J0IGNvbnN0IFRFWFRfSkFWQVNDUklQVF9DT05URU5UX1RZUEUgPSBcInRleHQvamF2YXNjcmlwdFwiO1xuZXhwb3J0IGNvbnN0IFRFWFRfSFRNTF9DSEFSU0VUX1VURl84X0NPTlRFTlRfVFlQRSA9IFwidGV4dC9odG1sOyBjaGFyc2V0PXV0Zi04XCI7XG5leHBvcnQgY29uc3QgVEVYVF9QTEFJTl9DSEFSU0VUX1VURl84X0NPTlRFTlRfVFlQRSA9IFwidGV4dC9wbGFpbjsgY2hhcnNldD11dGYtOFwiO1xuZXhwb3J0IGNvbnN0IEFQUExJQ0FUSU9OX0pTT05fQ09OVEVOVF9UWVBFID0gXCJhcHBsaWNhdGlvbi9qc29uXCI7XG5leHBvcnQgY29uc3QgQVBQTElDQVRJT05fT0NURVRfU1RSRUFNX0NPTlRFTlRfVFlQRSA9IFwiYXBwbGljYXRpb24vb2N0ZXQtc3RyZWFtXCI7XG5leHBvcnQgY29uc3QgQVBQTElDQVRJT05fWF9XV1dfRk9STV9FTkNPREVEX0NPTlRFTlRfVFlQRSA9IFwiYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkXCI7XG5leHBvcnQgY29uc3QgQVBQTElDQVRJT05fSlNPTl9DSEFSU0VUX1VURl84X0NPTlRFTlRfVFlQRSA9IFwiYXBwbGljYXRpb24vanNvbjsgY2hhcnNldD11dGYtOFwiO1xuZXhwb3J0IGNvbnN0IEFQUExJQ0FUSU9OX1hfV1dXX0ZPUk1fRU5DT0RFRF9DSEFSU0VUX1VURl84X0NPTlRFTlRfVFlQRSA9IFwiYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkOyBjaGFyc2V0PXV0Zi04XCI7XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgSU1BR0VfUE5HX0NPTlRFTlRfVFlQRSxcbiAgSU1BR0VfU1ZHX0NPTlRFTlRfVFlQRSxcbiAgSU1BR0VfSlBFR19DT05URU5UX1RZUEUsXG4gIElNQUdFX0lDT05fQ09OVEVOVF9UWVBFLFxuICBURVhUX0NTU19DT05URU5UX1RZUEUsXG4gIFRFWFRfSFRNTF9DT05URU5UX1RZUEUsXG4gIFRFWFRfUExBSU5fQ09OVEVOVF9UWVBFLFxuICBURVhUX0pBVkFTQ1JJUFRfQ09OVEVOVF9UWVBFLFxuICBURVhUX0hUTUxfQ0hBUlNFVF9VVEZfOF9DT05URU5UX1RZUEUsXG4gIFRFWFRfUExBSU5fQ0hBUlNFVF9VVEZfOF9DT05URU5UX1RZUEUsXG4gIEFQUExJQ0FUSU9OX0pTT05fQ09OVEVOVF9UWVBFLFxuICBBUFBMSUNBVElPTl9PQ1RFVF9TVFJFQU1fQ09OVEVOVF9UWVBFLFxuICBBUFBMSUNBVElPTl9KU09OX0NIQVJTRVRfVVRGXzhfQ09OVEVOVF9UWVBFLFxuICBBUFBMSUNBVElPTl9YX1dXV19GT1JNX0VOQ09ERURfQ09OVEVOVF9UWVBFLFxuICBBUFBMSUNBVElPTl9YX1dXV19GT1JNX0VOQ09ERURfQ0hBUlNFVF9VVEZfOF9DT05URU5UX1RZUEVcbn07XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBaRVJPXzBfU1RBVFVTX01FU1NBR0UgPSBcIlwiO1xuZXhwb3J0IGNvbnN0IE9LXzIwMF9TVEFUVVNfTUVTU0FHRSA9IFwiT0tcIjtcbmV4cG9ydCBjb25zdCBGT1VORF8zMDJfU1RBVFVTX01FU1NBR0UgPSBcIkZvdW5kXCI7XG5leHBvcnQgY29uc3QgQ1JFQVRFRF8yMDFfU1RBVFVTX01FU1NBR0UgPSBcIkNyZWF0ZWRcIjtcbmV4cG9ydCBjb25zdCBDT05GTElDVF80MDlfU1RBVFVTX01FU1NBR0UgPSBcIkNvbmZsaWN0XCI7XG5leHBvcnQgY29uc3QgU0VFX09USEVSXzMwM19TVEFUVVNfTUVTU0FHRSA9IFwiU2VlIG90aGVyXCI7XG5leHBvcnQgY29uc3QgRk9SQklEREVOXzQwM19TVEFUVVNfTUVTU0FHRSA9IFwiRm9yYmlkZGVuXCI7XG5leHBvcnQgY29uc3QgTk9UX0ZPVU5EXzQwNF9TVEFUVVNfTUVTU0FHRSA9IFwiTm90IGZvdW5kXCI7XG5leHBvcnQgY29uc3QgTk9fQ09OVEVOVF8yMDRfU1RBVFVTX01FU1NBR0UgPSBcIk5vIGNvbnRlbnRcIjtcbmV4cG9ydCBjb25zdCBCQURfR0FURVdBWV81MDJfU1RBVFVTX01FU1NBR0UgPSBcIkJhZCBnYXRld2F5XCI7XG5leHBvcnQgY29uc3QgQkFEX1JFUVVFU1RfNDAwX1NUQVRVU19NRVNTQUdFID0gXCJCYWQgcmVxdWVzdFwiO1xuZXhwb3J0IGNvbnN0IFVOQVVUSE9SSVpFRF80MDFfU1RBVFVTX01FU1NBR0UgPSBcIlVuYXV0aG9yaXplZFwiO1xuZXhwb3J0IGNvbnN0IE5PVF9BQ0NFUFRBQkxFXzQwNl9TVEFUVVNfTUVTU0FHRSA9IFwiTm90IEFjY2VwdGFibGVcIjtcbmV4cG9ydCBjb25zdCBSRVFVRVNUX1RJTUVPVVRfNDA4X1NUQVRVU19NRVNTQUdFID0gXCJSZXF1ZXN0IHRpbWVvdXRcIjtcbmV4cG9ydCBjb25zdCBUT09fTUFOWV9SRVFVRVNUU180MjlfU1RBVFVTX01FU1NBR0UgPSBcIlRvbyBtYW55IHJlcXVlc3RzXCI7XG5leHBvcnQgY29uc3QgTUVUSE9EX05PVF9BTExPV0VEXzQwNV9TVEFUVVNfTUVTU0FHRSA9IFwiTWV0aG9kIG5vdCBhbGxvd2VkXCI7XG5leHBvcnQgY29uc3QgU0VSVklDRV9VTkFWQUlMQUJMRV81MDNfU1RBVFVTX01FU1NBR0UgPSBcIlNlcnZpY2UgdW5hdmFpbGFibGVcIjtcbmV4cG9ydCBjb25zdCBVTlBST0NFU1NBQkxFX0VOVElUWV80MjJfU1RBVFVTX01FU1NBR0UgPSBcIlVucHJvY2Vzc2FibGUgRW50aXR5XCI7XG5leHBvcnQgY29uc3QgSU5URVJOQUxfU0VSVkVSX0VSUk9SXzUwMF9TVEFUVVNfTUVTU0FHRSA9IFwiSW50ZXJuYWwgc2VydmVyIGVycm9yXCI7XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgWkVST18wX1NUQVRVU19NRVNTQUdFLFxuICBPS18yMDBfU1RBVFVTX01FU1NBR0UsXG4gIEZPVU5EXzMwMl9TVEFUVVNfTUVTU0FHRSxcbiAgQ1JFQVRFRF8yMDFfU1RBVFVTX01FU1NBR0UsXG4gIENPTkZMSUNUXzQwOV9TVEFUVVNfTUVTU0FHRSxcbiAgU0VFX09USEVSXzMwM19TVEFUVVNfTUVTU0FHRSxcbiAgRk9SQklEREVOXzQwM19TVEFUVVNfTUVTU0FHRSxcbiAgTk9UX0ZPVU5EXzQwNF9TVEFUVVNfTUVTU0FHRSxcbiAgTk9fQ09OVEVOVF8yMDRfU1RBVFVTX01FU1NBR0UsXG4gIEJBRF9HQVRFV0FZXzUwMl9TVEFUVVNfTUVTU0FHRSxcbiAgQkFEX1JFUVVFU1RfNDAwX1NUQVRVU19NRVNTQUdFLFxuICBVTkFVVEhPUklaRURfNDAxX1NUQVRVU19NRVNTQUdFLFxuICBOT1RfQUNDRVBUQUJMRV80MDZfU1RBVFVTX01FU1NBR0UsXG4gIFJFUVVFU1RfVElNRU9VVF80MDhfU1RBVFVTX01FU1NBR0UsXG4gIFRPT19NQU5ZX1JFUVVFU1RTXzQyOV9TVEFUVVNfTUVTU0FHRSxcbiAgTUVUSE9EX05PVF9BTExPV0VEXzQwNV9TVEFUVVNfTUVTU0FHRSxcbiAgU0VSVklDRV9VTkFWQUlMQUJMRV81MDNfU1RBVFVTX01FU1NBR0UsXG4gIFVOUFJPQ0VTU0FCTEVfRU5USVRZXzQyMl9TVEFUVVNfTUVTU0FHRSxcbiAgSU5URVJOQUxfU0VSVkVSX0VSUk9SXzUwMF9TVEFUVVNfTUVTU0FHRVxufTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZXhwb3J0IGNvbnN0IEVORCA9IFwiZW5kXCI7XG5leHBvcnQgY29uc3QgWkVSTyA9IFwiMFwiO1xuZXhwb3J0IGNvbnN0IERBVEEgPSBcImRhdGFcIjtcbmV4cG9ydCBjb25zdCBFUlJPUiA9IFwiZXJyb3JcIjtcbmV4cG9ydCBjb25zdCBDTE9TRSA9IFwiY2xvc2VcIjtcbmV4cG9ydCBjb25zdCBTVFJJTkcgPSBcInN0cmluZ1wiO1xuZXhwb3J0IGNvbnN0IERFRkFVTFQgPSBcImRlZmF1bHRcIjtcbmV4cG9ydCBjb25zdCBGVU5DVElPTiA9IFwiZnVuY3Rpb25cIjtcbmV4cG9ydCBjb25zdCBFTlZJUk9OTUVOVCA9IFwiRU5WSVJPTk1FTlRcIjtcbmV4cG9ydCBjb25zdCBFTVBUWV9TVFJJTkcgPSBcIlwiO1xuZXhwb3J0IGNvbnN0IFBBQ0tBR0VfSlNPTiA9IFwicGFja2FnZS5qc29uXCI7XG5leHBvcnQgY29uc3QgT0JKRUNUX09CSkVDVCA9IFwiW29iamVjdCBPYmplY3RdXCI7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBmaXJzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbMF07fVxuXG5leHBvcnQgZnVuY3Rpb24gc2Vjb25kKGFycmF5KSB7IHJldHVybiBhcnJheVsxXTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gdGhpcmQoYXJyYXkpIHsgcmV0dXJuIGFycmF5WzJdOyB9XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3VydGgoYXJyYXkpIHsgcmV0dXJuIGFycmF5WzNdOyB9XG5cbmV4cG9ydCBmdW5jdGlvbiBmaWZ0aChhcnJheSkgeyByZXR1cm4gYXJyYXlbNF07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIHNpeHRoKGFycmF5KSB7IHJldHVybiBhcnJheVs1XTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gc2V2ZW50aChhcnJheSkgeyByZXR1cm4gYXJyYXlbNl07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIGVpZ2h0aChhcnJheSkgeyByZXR1cm4gYXJyYXlbN107IH1cblxuZXhwb3J0IGZ1bmN0aW9uIG5pbnRoKGFycmF5KSB7IHJldHVybiBhcnJheVs4XTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gdGVudGgoYXJyYXkpIHsgcmV0dXJuIGFycmF5WzldOyB9XG5cbmV4cG9ydCBmdW5jdGlvbiBmaXJzdExhc3QoYXJyYXkpIHsgcmV0dXJuIGFycmF5W2FycmF5Lmxlbmd0aCAtIDFdOyB9XG5cbmV4cG9ydCBmdW5jdGlvbiBzZWNvbmRMYXN0KGFycmF5KSB7IHJldHVybiBhcnJheVthcnJheS5sZW5ndGggLSAyXTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gdGhpcmRMYXN0KGFycmF5KSB7IHJldHVybiBhcnJheVthcnJheS5sZW5ndGggLSAzXTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gZm91cnRoTGFzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbYXJyYXkubGVuZ3RoIC0gNF07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIGZpZnRoTGFzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbYXJyYXkubGVuZ3RoIC0gNV07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIHNpeHRoTGFzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbYXJyYXkubGVuZ3RoIC0gNl07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldmVudGhMYXN0KGFycmF5KSB7IHJldHVybiBhcnJheVthcnJheS5sZW5ndGggLSA3XTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gZWlnaHRoTGFzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbYXJyYXkubGVuZ3RoIC0gOF07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIG5pbnRoTGFzdChhcnJheSkgeyByZXR1cm4gYXJyYXlbYXJyYXkubGVuZ3RoIC0gOV07IH1cblxuZXhwb3J0IGZ1bmN0aW9uIGxhc3QoYXJyYXkpIHsgcmV0dXJuIGFycmF5W2FycmF5Lmxlbmd0aCAtIDFdOyB9XG5cbmV4cG9ydCBmdW5jdGlvbiBoZWFkKGFycmF5KSB7IHJldHVybiBhcnJheS5zbGljZSgwLCAxKTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gdGFpbChhcnJheSkgeyByZXR1cm4gYXJyYXkuc2xpY2UoMSk7IH1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhY2soYXJyYXkpIHsgcmV0dXJuIGFycmF5LnNsaWNlKC0xKTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gZnJvbnQoYXJyYXkpIHsgcmV0dXJuIGFycmF5LnNsaWNlKDAsIC0xKTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gcHVzaChhcnJheUEsIGFycmF5QikgeyByZXR1cm4gQXJyYXkucHJvdG90eXBlLnB1c2guYXBwbHkoYXJyYXlBLCBhcnJheUIpOyB9XG5cbmV4cG9ydCBmdW5jdGlvbiB1bnNoaWZ0KGFycmF5QSwgYXJyYXlCKSB7IHJldHVybiBBcnJheS5wcm90b3R5cGUudW5zaGlmdC5hcHBseShhcnJheUEsIGFycmF5Qik7IH1cblxuZXhwb3J0IGZ1bmN0aW9uIG1lcmdlKGFycmF5QSwgYXJyYXlCKSB7IEFycmF5LnByb3RvdHlwZS5wdXNoLmFwcGx5KGFycmF5QSwgYXJyYXlCKTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gY29uY2F0KGFycmF5QSwgZWxlbWVudE9yQXJyYXkyKSB7XG4gIGNvbnN0IGFycmF5QiA9IEFycmF5LmlzQXJyYXkoZWxlbWVudE9yQXJyYXkyKSA/XG4gICAgICAgICAgICAgICAgICAgZWxlbWVudE9yQXJyYXkyIDpcbiAgICAgICAgICAgICAgICAgICAgWyBlbGVtZW50T3JBcnJheTIgXTtcblxuICBBcnJheS5wcm90b3R5cGUucHVzaC5hcHBseShhcnJheUEsIGFycmF5Qik7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzcGxpY2UoYXJyYXlBLCBzdGFydCwgZGVsZXRlQ291bnQgPSBJbmZpbml0eSwgYXJyYXlCID0gW10pIHtcbiAgcmV0dXJuIEFycmF5LnByb3RvdHlwZS5zcGxpY2UuY2FsbChhcnJheUEsIHN0YXJ0LCBkZWxldGVDb3VudCwgLi4uYXJyYXlCKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNsZWFyKGFycmF5KSB7XG4gIGNvbnN0IHN0YXJ0ID0gMDtcblxuICByZXR1cm4gQXJyYXkucHJvdG90eXBlLnNwbGljZS5jYWxsKGFycmF5LCBzdGFydCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjbG9uZShhcnJheSkge1xuICBjb25zdCBzdGFydCA9IDA7XG5cbiAgcmV0dXJuIEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKGFycmF5LCBzdGFydCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZXZlcnNlKGFycmF5KSB7XG4gIGNvbnN0IHN0YXJ0ID0gMDtcblxuICByZXR1cm4gQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYXJyYXksIHN0YXJ0KS5yZXZlcnNlKCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb3B5KGFycmF5QSwgYXJyYXlCKSB7XG4gIGNvbnN0IHN0YXJ0ID0gMCxcbiAgICAgICAgZGVsZXRlQ291bnQgPSBhcnJheUIubGVuZ3RoOyAgLy8vXG5cbiAgQXJyYXkucHJvdG90eXBlLnNwbGljZS5jYWxsKGFycmF5QSwgc3RhcnQsIGRlbGV0ZUNvdW50LCAuLi5hcnJheUIpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZmlsdGVyKGFycmF5LCBjYWxsYmFjaykge1xuICBjb25zdCBkZWxldGVkRWxlbWVudHMgPSBbXSxcbiAgICAgICAgYXJyYXlMZW5ndGggPSBhcnJheS5sZW5ndGg7XG5cbiAgZm9yIChsZXQgaW5kZXggPSBhcnJheUxlbmd0aCAtIDE7IGluZGV4ID49IDA7IGluZGV4LS0pIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmICghcGFzc2VkKSB7XG4gICAgICBjb25zdCBzdGFydCA9IGluZGV4LCAgLy8vXG4gICAgICAgICAgICBkZWxldGVDb3VudCA9IDEsXG4gICAgICAgICAgICBkZWxldGVkRWxlbWVudCA9IEFycmF5LnByb3RvdHlwZS5zcGxpY2UuY2FsbChhcnJheSwgc3RhcnQsIGRlbGV0ZUNvdW50KS5wb3AoKTtcblxuICAgICAgZGVsZXRlZEVsZW1lbnRzLnVuc2hpZnQoZGVsZXRlZEVsZW1lbnQpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBkZWxldGVkRWxlbWVudHM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwcnVuZShhcnJheSwgY2FsbGJhY2spIHtcbiAgbGV0IGRlbGV0ZWRFbGVtZW50ID0gdW5kZWZpbmVkO1xuXG4gIEFycmF5LnByb3RvdHlwZS5zb21lLmNhbGwoYXJyYXksIChlbGVtZW50LCBpbmRleCkgPT4ge1xuICAgIGNvbnN0IHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmICghcGFzc2VkKSB7XG4gICAgICBjb25zdCBzdGFydCA9IGluZGV4LCAgLy8vXG4gICAgICAgICAgICBkZWxldGVDb3VudCA9IDE7XG5cbiAgICAgIGRlbGV0ZWRFbGVtZW50ID0gQXJyYXkucHJvdG90eXBlLnNwbGljZS5jYWxsKGFycmF5LCBzdGFydCwgZGVsZXRlQ291bnQpLnBvcCgpOyAgLy8vXG5cbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgfSk7XG5cbiAgcmV0dXJuIGRlbGV0ZWRFbGVtZW50O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZXh0cmFjdChhcnJheSwgY2FsbGJhY2spIHtcbiAgbGV0IGRlbGV0ZWRFbGVtZW50ID0gdW5kZWZpbmVkO1xuXG4gIEFycmF5LnByb3RvdHlwZS5zb21lLmNhbGwoYXJyYXksIChlbGVtZW50LCBpbmRleCkgPT4ge1xuICAgIGNvbnN0IHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIGNvbnN0IHN0YXJ0ID0gaW5kZXgsICAvLy9cbiAgICAgICAgICAgIGRlbGV0ZUNvdW50ID0gMTtcblxuICAgICAgZGVsZXRlZEVsZW1lbnQgPSBBcnJheS5wcm90b3R5cGUuc3BsaWNlLmNhbGwoYXJyYXksIHN0YXJ0LCBkZWxldGVDb3VudCkucG9wKCk7ICAvLy9cblxuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICB9KTtcblxuICByZXR1cm4gZGVsZXRlZEVsZW1lbnQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wcmVzcyhhcnJheSwgY2FsbGJhY2spIHtcbiAgbGV0IGluZGV4QiA9IDAsXG4gICAgICBhcnJheUxlbmd0aCA9IGFycmF5Lmxlbmd0aDtcblxuICB3aGlsZSAoaW5kZXhCIDwgYXJyYXlMZW5ndGgpIHtcbiAgICBjb25zdCBlbGVtZW50QiA9IGFycmF5W2luZGV4Ql07XG5cbiAgICBmb3IgKGxldCBpbmRleEEgPSBhcnJheUxlbmd0aCAtIDE7IGluZGV4QSA+IGluZGV4QjsgaW5kZXhBLS0pIHtcbiAgICAgIGNvbnN0IGVsZW1lbnRBID0gYXJyYXlbaW5kZXhBXSxcbiAgICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnRBLCBlbGVtZW50Qik7XG5cbiAgICAgIGlmICghcGFzc2VkKSB7XG4gICAgICAgIGNvbnN0IHN0YXJ0ID0gaW5kZXhBLCAvLy9cbiAgICAgICAgICAgICAgZGVsZXRlQ291bnQgPSAxO1xuXG4gICAgICAgIEFycmF5LnByb3RvdHlwZS5zcGxpY2UuY2FsbChhcnJheSwgc3RhcnQsIGRlbGV0ZUNvdW50KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpbmRleEIrKztcblxuICAgIGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvbmUoYXJyYXksIGNhbGxiYWNrKSB7XG4gIGxldCBmb3VuZCA9IGZhbHNlO1xuXG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF0sXG4gICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudCwgaW5kZXgpO1xuXG4gICAgaWYgKHBhc3NlZCkge1xuICAgICAgaWYgKCFmb3VuZCkge1xuICAgICAgICBmb3VuZCA9IHRydWU7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBmb3VuZCA9IGZhbHNlO1xuXG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiBmb3VuZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGVhY2goYXJyYXksIGNhbGxiYWNrKSB7XG4gIGxldCBmb3VuZCA9IGZhbHNlO1xuXG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF0sXG4gICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudCwgaW5kZXgpO1xuXG4gICAgaWYgKHBhc3NlZCkge1xuICAgICAgZm91bmQgPSB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICBmb3VuZCA9IGZhbHNlO1xuXG4gICAgICBicmVhaztcbiAgICB9XG4gIH1cblxuICByZXR1cm4gZm91bmQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmaW5kKGFycmF5LCBjYWxsYmFjaykge1xuICBjb25zdCBlbGVtZW50cyA9IFtdLFxuICAgICAgICBhcnJheUxlbmd0aCA9IGFycmF5Lmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlMZW5ndGg7IGluZGV4KyspIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIGVsZW1lbnRzLnB1c2goZWxlbWVudCk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGVsZW1lbnRzO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcGF0Y2goYXJyYXlBLCBlbGVtZW50QiwgY2FsbGJhY2spIHtcbiAgbGV0IGZvdW5kID0gZmFsc2U7XG5cbiAgY29uc3QgYXJyYXlBTGVuZ3RoID0gYXJyYXlBLmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlBTGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgY29uc3QgZWxlbWVudEEgPSBhcnJheUFbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnRBLCBpbmRleCk7XG5cbiAgICBpZiAocGFzc2VkKSB7XG4gICAgICBBcnJheS5wcm90b3R5cGUucHVzaC5jYWxsKGFycmF5QSwgZWxlbWVudEIpO1xuXG4gICAgICBmb3VuZCA9IHRydWU7XG5cbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBmb3VuZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlcGxhY2UoYXJyYXlBLCBlbGVtZW50QiwgY2FsbGJhY2spIHtcbiAgbGV0IGZvdW5kID0gZmFsc2U7XG5cbiAgY29uc3QgYXJyYXlBTGVuZ3RoID0gYXJyYXlBLmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlBTGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgY29uc3QgZWxlbWVudEEgPSBhcnJheUFbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnRBLCBpbmRleCk7XG5cbiAgICBpZiAocGFzc2VkKSB7XG4gICAgICBjb25zdCBzdGFydCA9IGluZGV4LCAgLy8vXG4gICAgICAgICAgICBkZWxldGVDb3VudCA9IDE7XG5cbiAgICAgIEFycmF5LnByb3RvdHlwZS5zcGxpY2UuY2FsbChhcnJheUEsIHN0YXJ0LCBkZWxldGVDb3VudCwgZWxlbWVudEIpO1xuXG4gICAgICBmb3VuZCA9IHRydWU7XG5cbiAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBmb3VuZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHppcChhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXkgPSBBcnJheS5wcm90b3R5cGUubWFwLmNhbGwoYXJyYXlBLCAoZWxlbWVudEEsIGluZGV4KSA9PiB7XG4gICAgY29uc3QgZWxlbWVudEIgPSBhcnJheUJbaW5kZXhdLFxuICAgICAgICAgIGVsZW1lbnQgPSBjYWxsYmFjayhlbGVtZW50QSwgZWxlbWVudEIsIGluZGV4KTtcblxuICAgIHJldHVybiBlbGVtZW50O1xuICB9KTtcblxuICByZXR1cm4gYXJyYXk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtYXRjaChhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgbGV0IG1hdGNoZXMgPSBmYWxzZTtcblxuICBjb25zdCBhcnJheUFMZW5ndGggPSBhcnJheUEubGVuZ3RoLFxuICAgICAgICBhcnJheUJMZW5ndGggPSBhcnJheUIubGVuZ3RoO1xuXG4gIGlmIChhcnJheUFMZW5ndGggPT09IGFycmF5Qkxlbmd0aCkge1xuICAgIG1hdGNoZXMgPSBBcnJheS5wcm90b3R5cGUuZXZlcnkuY2FsbChhcnJheUEsIChlbGVtZW50QSwgaW5kZXgpID0+IHtcbiAgICAgIGNvbnN0IGVsZW1lbnRCID0gYXJyYXlCW2luZGV4XSxcbiAgICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnRBLCBlbGVtZW50QiwgaW5kZXgpO1xuXG4gICAgICBpZiAocGFzc2VkKSB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcmV0dXJuIG1hdGNoZXM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wYXJlKGFycmF5QSwgYXJyYXlCLCBjYWxsYmFjaykge1xuICBsZXQgY29tcGFyZXMgPSBmYWxzZTtcblxuICBjb25zdCBhcnJheUFMZW5ndGggPSBhcnJheUEubGVuZ3RoLFxuICAgICAgICBhcnJheUJMZW5ndGggPSBhcnJheUIubGVuZ3RoO1xuXG4gIGlmIChhcnJheUFMZW5ndGggPT09IGFycmF5Qkxlbmd0aCkge1xuICAgIGFycmF5QiA9IGNsb25lKGFycmF5Qik7IC8vL1xuXG4gICAgY29tcGFyZXMgPSBBcnJheS5wcm90b3R5cGUuZXZlcnkuY2FsbChhcnJheUEsKGVsZW1lbnRBKSA9PiB7XG4gICAgICBjb25zdCBlbGVtZW50QiA9IGV4dHJhY3QoYXJyYXlCLCAoZWxlbWVudEIpID0+IHtcbiAgICAgICAgY29uc3QgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudEEsIGVsZW1lbnRCKTtcblxuICAgICAgICBpZiAocGFzc2VkKSB7XG4gICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICBpZiAoZWxlbWVudEIgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHJldHVybiBjb21wYXJlcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvcnJlbGF0ZShhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgbGV0IGNvcnJlbGF0ZXM7XG5cbiAgYXJyYXlCID0gY2xvbmUoYXJyYXlCKTsgLy8vXG5cbiAgY29ycmVsYXRlcyA9IEFycmF5LnByb3RvdHlwZS5ldmVyeS5jYWxsKGFycmF5QSwoZWxlbWVudEEpID0+IHtcbiAgICBjb25zdCBlbGVtZW50QiA9IGV4dHJhY3QoYXJyYXlCLCAoZWxlbWVudEIpID0+IHtcbiAgICAgIGNvbnN0IHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnRBLCBlbGVtZW50Qik7XG5cbiAgICAgIGlmIChwYXNzZWQpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBpZiAoZWxlbWVudEIgIT09IHVuZGVmaW5lZCkge1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICB9KTtcblxuICByZXR1cm4gY29ycmVsYXRlcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmUoYXJyYXlBLCBhcnJheUIsIGNhbGxiYWNrKSB7XG4gIGxldCByZXNvbHZlZDtcblxuICBhcnJheUEgPSBjbG9uZShhcnJheUEpOyAvLy9cblxuICBmb3IgKDs7KSB7XG4gICAgY29uc3QgYXJyYXlBTGVuZ3RoID0gYXJyYXlBLmxlbmd0aDtcblxuICAgIGlmIChhcnJheUFMZW5ndGggPT09IDApIHtcbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGxldCByZXNvbHZlZCA9IGZhbHNlO1xuXG4gICAgQXJyYXkucHJvdG90eXBlLmZvckVhY2guY2FsbChhcnJheUEsIChlbGVtZW50QSkgPT4ge1xuICAgICAgY29uc3QgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudEEpO1xuXG4gICAgICBpZiAocGFzc2VkKSB7XG4gICAgICAgIGNvbnN0IGVsZW1lbnRCID0gZWxlbWVudEE7ICAvLy9cblxuICAgICAgICBBcnJheS5wcm90b3R5cGUucHVzaC5jYWxsKGFycmF5QiwgZWxlbWVudEIpO1xuXG4gICAgICAgIHJlc29sdmVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGlmICghcmVzb2x2ZWQpIHtcbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGZpbHRlcihhcnJheUEsIChlbGVtZW50QSkgPT4ge1xuICAgICAgY29uc3QgYXJyYXlCSW5jbHVkZXNFbGVtZW50QSA9IEFycmF5LnByb3RvdHlwZS5pbmNsdWRlcy5jYWxsKGFycmF5QiwgZWxlbWVudEEpO1xuXG4gICAgICBpZiAoIWFycmF5QkluY2x1ZGVzRWxlbWVudEEpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBjb25zdCBhcnJheUFMZW5ndGggPSBhcnJheUEubGVuZ3RoO1xuXG4gIHJlc29sdmVkID0gKGFycmF5QUxlbmd0aCA9PT0gMCk7XG5cbiAgcmV0dXJuIHJlc29sdmVkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY29tYmluZShhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgYXJyYXlBID0gQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYXJyYXlBKTsgIC8vL1xuICBhcnJheUIgPSBBcnJheS5wcm90b3R5cGUuc2xpY2UuY2FsbChhcnJheUIpOyAgLy8vXG5cbiAgY29uc3QgYXJyYXkgPSBbXG4gICAgLi4uYXJyYXlBLFxuICAgIC4uLmFycmF5QlxuICBdO1xuXG4gIGNvbXByZXNzKGFycmF5LCBjYWxsYmFjayk7XG5cbiAgcmV0dXJuIGFycmF5O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYXVnbWVudChhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXlCTGVuZ3RoID0gYXJyYXlCLmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlCTGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgY29uc3QgZWxlbWVudCA9IGFycmF5QltpbmRleF0sXG4gICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudCwgaW5kZXgpO1xuXG4gICAgaWYgKHBhc3NlZCkge1xuICAgICAgQXJyYXkucHJvdG90eXBlLnB1c2guY2FsbChhcnJheUEsIGVsZW1lbnQpO1xuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2VwYXJhdGUoYXJyYXksIGFycmF5QSwgYXJyYXlCLCBjYWxsYmFjaykge1xuICBjb25zdCBhcnJheUxlbmd0aCA9IGFycmF5Lmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlMZW5ndGg7IGluZGV4KyspIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIEFycmF5LnByb3RvdHlwZS5wdXNoLmNhbGwoYXJyYXlBLCBlbGVtZW50KTtcbiAgICB9IGVsc2Uge1xuICAgICAgQXJyYXkucHJvdG90eXBlLnB1c2guY2FsbChhcnJheUIsIGVsZW1lbnQpO1xuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdW5pb24oYXJyYXlBLCBhcnJheUIsIGNhbGxiYWNrKSB7XG4gIGFycmF5QSA9IEFycmF5LnByb3RvdHlwZS5zbGljZS5jYWxsKGFycmF5QSk7ICAvLy9cbiAgYXJyYXlCID0gQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYXJyYXlCKTsgIC8vL1xuXG4gIGNvbnN0IGNvbWJpbmVkQXJyYXkgPSBbXG4gICAgLi4uYXJyYXlBLFxuICAgIC4uLmFycmF5QlxuICBdO1xuXG4gIGNvbnN0IGFycmF5ID0gW10sXG4gICAgICAgIGNvbWJpbmVkQXJyYXlMZW5ndGggPSBjb21iaW5lZEFycmF5Lmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgY29tYmluZWRBcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGxldCBmb3VuZCA9IGZhbHNlO1xuXG4gICAgY29uc3QgYXJyYXlMZW5ndGggPSBhcnJheS5sZW5ndGgsXG4gICAgICAgICAgY29tYmluZWRFbGVtZW50ID0gY29tYmluZWRBcnJheVtpbmRleF07XG5cbiAgICBmb3IgKGxldCBhcnJheUluZGV4ID0gMDsgYXJyYXlJbmRleCA8IGFycmF5TGVuZ3RoOyBhcnJheUluZGV4KyspIHtcbiAgICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVthcnJheUluZGV4XSxcbiAgICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGNvbWJpbmVkRWxlbWVudCk7XG5cbiAgICAgIGlmIChwYXNzZWQpIHtcbiAgICAgICAgZm91bmQgPSB0cnVlO1xuXG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICghZm91bmQpIHtcbiAgICAgIEFycmF5LnByb3RvdHlwZS5wdXNoLmNhbGwoYXJyYXksIGNvbWJpbmVkRWxlbWVudCk7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGFycmF5O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaW50ZXJzZWN0aW9uKGFycmF5QSwgYXJyYXlCLCBjYWxsYmFjaykge1xuICBjb25zdCBhcnJheSA9IFtdLFxuICAgICAgICBhcnJheUFMZW5ndGggPSBhcnJheUEubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4QSA9IDA7IGluZGV4QSA8IGFycmF5QUxlbmd0aDsgaW5kZXhBKyspIHtcbiAgICBsZXQgZm91bmQgPSBmYWxzZTtcblxuICAgIGNvbnN0IGVsZW1lbnRBID0gYXJyYXlBW2luZGV4QV0sXG4gICAgICAgICAgYXJyYXlCTGVuZ3RoID0gYXJyYXlCLmxlbmd0aDtcblxuICAgIGZvciAobGV0IGluZGV4QiA9IDA7IGluZGV4QiA8IGFycmF5Qkxlbmd0aDsgaW5kZXhCKyspIHtcbiAgICAgIGNvbnN0IGVsZW1lbnRCID0gYXJyYXlCW2luZGV4Ql0sXG4gICAgICAgICAgICBwYXNzZWQgPSBjYWxsYmFjayhlbGVtZW50QSwgZWxlbWVudEIpO1xuXG4gICAgICBpZiAocGFzc2VkKSB7XG4gICAgICAgIGZvdW5kID0gdHJ1ZTtcblxuICAgICAgICBicmVhaztcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoZm91bmQpIHtcbiAgICAgIEFycmF5LnByb3RvdHlwZS5wdXNoLmNhbGwoYXJyYXksIGVsZW1lbnRBKTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gYXJyYXk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBsZWZ0RGlmZmVyZW5jZShhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXkgPSBbXSxcbiAgICAgICAgYXJyYXlBTGVuZ3RoID0gYXJyYXlBLmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleEEgPSAwOyBpbmRleEEgPCBhcnJheUFMZW5ndGg7IGluZGV4QSsrKSB7XG4gICAgbGV0IGZvdW5kID0gZmFsc2U7XG5cbiAgICBjb25zdCBlbGVtZW50QSA9IGFycmF5QVtpbmRleEFdLFxuICAgICAgICAgIGFycmF5Qkxlbmd0aCA9IGFycmF5Qi5sZW5ndGg7XG5cbiAgICBmb3IgKGxldCBpbmRleEIgPSAwOyBpbmRleEIgPCBhcnJheUJMZW5ndGg7IGluZGV4QisrKSB7XG4gICAgICBjb25zdCBlbGVtZW50QiA9IGFycmF5QltpbmRleEJdLFxuICAgICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudEEsIGVsZW1lbnRCKTtcblxuICAgICAgaWYgKHBhc3NlZCkge1xuICAgICAgICBmb3VuZCA9IHRydWU7XG5cbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCFmb3VuZCkge1xuICAgICAgQXJyYXkucHJvdG90eXBlLnB1c2guY2FsbChhcnJheSwgZWxlbWVudEEpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBhcnJheTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJpZ2h0RGlmZmVyZW5jZShhcnJheUEsIGFycmF5QiwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXkgPSBbXSxcbiAgICAgICAgYXJyYXlCTGVuZ3RoID0gYXJyYXlCLmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleEIgPSAwOyBpbmRleEIgPCBhcnJheUJMZW5ndGg7IGluZGV4QisrKSB7XG4gICAgbGV0IGZvdW5kID0gZmFsc2U7XG5cbiAgICBjb25zdCBlbGVtZW50QiA9IGFycmF5QltpbmRleEJdLFxuICAgICAgICAgIGFycmF5QUxlbmd0aCA9IGFycmF5QS5sZW5ndGg7XG5cbiAgICBmb3IgKGxldCBpbmRleEEgPSAwOyBpbmRleEEgPCBhcnJheUFMZW5ndGg7IGluZGV4QSsrKSB7XG4gICAgICBjb25zdCBlbGVtZW50QSA9IGFycmF5QVtpbmRleEFdLFxuICAgICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudEEsIGVsZW1lbnRCKTtcblxuICAgICAgaWYgKHBhc3NlZCkge1xuICAgICAgICBmb3VuZCA9IHRydWU7XG5cbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCFmb3VuZCkge1xuICAgICAgQXJyYXkucHJvdG90eXBlLnB1c2guY2FsbChhcnJheSwgZWxlbWVudEIpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBhcnJheTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZvcndhcmRzRmluZChhcnJheSwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXlMZW5ndGggPSBhcnJheS5sZW5ndGg7XG5cbiAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IGFycmF5TGVuZ3RoOyBpbmRleCsrKSB7XG4gICAgY29uc3QgZWxlbWVudCA9IGFycmF5W2luZGV4XSxcbiAgICAgICAgICBwYXNzZWQgPSBjYWxsYmFjayhlbGVtZW50LCBpbmRleCk7XG5cbiAgICBpZiAocGFzc2VkKSB7XG4gICAgICByZXR1cm4gZWxlbWVudDtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gdW5kZWZpbmVkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYmFja3dhcmRzRmluZChhcnJheSwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXlMZW5ndGggPSBhcnJheS5sZW5ndGg7XG5cbiAgZm9yIChsZXQgaW5kZXggPSBhcnJheUxlbmd0aCAtIDE7IGluZGV4ID49IDA7IGluZGV4LS0pIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIHJldHVybiBlbGVtZW50O1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiB1bmRlZmluZWQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3J3YXJkc1NvbWUoYXJyYXksIGNhbGxiYWNrKSB7XG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF0sXG4gICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudCwgaW5kZXgpO1xuICAgIFxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBmYWxzZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhY2t3YXJkc1NvbWUoYXJyYXksIGNhbGxiYWNrKSB7XG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gYXJyYXlMZW5ndGggLSAxOyBpbmRleCA+PSAwOyBpbmRleC0tKSB7XG4gICAgY29uc3QgZWxlbWVudCA9IGFycmF5W2luZGV4XSxcbiAgICAgICAgICBwYXNzZWQgPSBjYWxsYmFjayhlbGVtZW50LCBpbmRleCk7XG5cbiAgICBpZiAocGFzc2VkKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gZmFsc2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3J3YXJkc0V2ZXJ5KGFycmF5LCBjYWxsYmFjaykge1xuICBjb25zdCBhcnJheUxlbmd0aCA9IGFycmF5Lmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IDA7IGluZGV4IDwgYXJyYXlMZW5ndGg7IGluZGV4KyspIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmICghcGFzc2VkKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiYWNrd2FyZHNFdmVyeShhcnJheSwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXlMZW5ndGggPSBhcnJheS5sZW5ndGg7XG5cbiAgZm9yIChsZXQgaW5kZXggPSBhcnJheUxlbmd0aCAtIDE7IGluZGV4ID49IDA7IGluZGV4LS0pIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmICghcGFzc2VkKSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3J3YXJkc1JlZHVjZShhcnJheSwgY2FsbGJhY2ssIGluaXRpYWxWYWx1ZSkge1xuICBsZXQgdmFsdWUgPSBpbml0aWFsVmFsdWU7IC8vL1xuXG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF07XG5cbiAgICB2YWx1ZSA9IGNhbGxiYWNrKHZhbHVlLCBlbGVtZW50LCBpbmRleCk7XG4gIH1cblxuICByZXR1cm4gdmFsdWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiYWNrd2FyZHNSZWR1Y2UoYXJyYXksIGNhbGxiYWNrLCBpbml0aWFsVmFsdWUpIHtcbiAgbGV0IHZhbHVlID0gaW5pdGlhbFZhbHVlOyAvLy9cblxuICBjb25zdCBhcnJheUxlbmd0aCA9IGFycmF5Lmxlbmd0aDtcblxuICBmb3IgKGxldCBpbmRleCA9IGFycmF5TGVuZ3RoIC0gMTsgaW5kZXggPj0gMDsgaW5kZXgtLSkge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF07XG5cbiAgICB2YWx1ZSA9IGNhbGxiYWNrKHZhbHVlLCBlbGVtZW50LCBpbmRleCk7XG4gIH1cblxuICByZXR1cm4gdmFsdWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3J3YXJkc0ZvckVhY2goYXJyYXksIGNhbGxiYWNrKSB7XG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF07XG5cbiAgICBjYWxsYmFjayhlbGVtZW50LCBpbmRleCk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhY2t3YXJkc0ZvckVhY2goYXJyYXksIGNhbGxiYWNrKSB7XG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gYXJyYXlMZW5ndGggLSAxOyBpbmRleCA+PSAwOyBpbmRleC0tKSB7XG4gICAgY29uc3QgZWxlbWVudCA9IGFycmF5W2luZGV4XTtcblxuICAgIGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gZm9yd2FyZHNGaW5kSW5kZXgoYXJyYXksIGNhbGxiYWNrKSB7XG4gIGNvbnN0IGFycmF5TGVuZ3RoID0gYXJyYXkubGVuZ3RoO1xuXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBhcnJheUxlbmd0aDsgaW5kZXgrKykge1xuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF0sXG4gICAgICAgICAgcGFzc2VkID0gY2FsbGJhY2soZWxlbWVudCwgaW5kZXgpO1xuXG4gICAgaWYgKHBhc3NlZCkge1xuICAgICAgcmV0dXJuIGluZGV4O1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiAtMTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhY2t3YXJkc0ZpbmRJbmRleChhcnJheSwgY2FsbGJhY2spIHtcbiAgY29uc3QgYXJyYXlMZW5ndGggPSBhcnJheS5sZW5ndGg7XG5cbiAgZm9yIChsZXQgaW5kZXggPSBhcnJheUxlbmd0aCAtIDE7IGluZGV4ID49IDA7IGluZGV4LS0pIHtcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdLFxuICAgICAgICAgIHBhc3NlZCA9IGNhbGxiYWNrKGVsZW1lbnQsIGluZGV4KTtcblxuICAgIGlmIChwYXNzZWQpIHtcbiAgICAgIHJldHVybiBpbmRleDtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gLTE7XG59XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgZmlyc3QsXG4gIHNlY29uZCxcbiAgdGhpcmQsXG4gIGZvdXJ0aCxcbiAgZmlmdGgsXG4gIHNpeHRoLFxuICBzZXZlbnRoLFxuICBlaWdodGgsXG4gIG5pbnRoLFxuICBmaXJzdExhc3QsXG4gIHNlY29uZExhc3QsXG4gIHRoaXJkTGFzdCxcbiAgZm91cnRoTGFzdCxcbiAgZmlmdGhMYXN0LFxuICBzaXh0aExhc3QsXG4gIHNldmVudGhMYXN0LFxuICBlaWdodGhMYXN0LFxuICBuaW50aExhc3QsXG4gIGxhc3QsXG4gIGhlYWQsXG4gIHRhaWwsXG4gIGJhY2ssXG4gIGZyb250LFxuICBwdXNoLFxuICB1bnNoaWZ0LFxuICBjb25jYXQsXG4gIG1lcmdlLFxuICBjbGVhcixcbiAgY29weSxcbiAgemlwLFxuICBtYXRjaCxcbiAgY29tcGFyZSxcbiAgY29ycmVsYXRlLFxuICByZXNvbHZlLFxuICBvbmUsXG4gIGVhY2gsXG4gIGZpbmQsXG4gIGNsb25lLFxuICByZXBsYWNlLFxuICBzcGxpY2UsXG4gIGZpbHRlcixcbiAgcHJ1bmUsXG4gIGV4dHJhY3QsXG4gIHBhdGNoLFxuICBjb21wcmVzcyxcbiAgY29tYmluZSxcbiAgcmV2ZXJzZSxcbiAgYXVnbWVudCxcbiAgc2VwYXJhdGUsXG4gIHVuaW9uLFxuICBpbnRlcnNlY3Rpb24sXG4gIGxlZnREaWZmZXJlbmNlLFxuICByaWdodERpZmZlcmVuY2UsXG4gIGZvcndhcmRzRmluZCxcbiAgYmFja3dhcmRzRmluZCxcbiAgZm9yd2FyZHNTb21lLFxuICBiYWNrd2FyZHNTb21lLFxuICBmb3J3YXJkc0V2ZXJ5LFxuICBiYWNrd2FyZHNFdmVyeSxcbiAgZm9yd2FyZHNSZWR1Y2UsXG4gIGJhY2t3YXJkc1JlZHVjZSxcbiAgZm9yd2FyZHNGb3JFYWNoLFxuICBiYWNrd2FyZHNGb3JFYWNoLFxuICBmb3J3YXJkc0ZpbmRJbmRleCxcbiAgYmFja3dhcmRzRmluZEluZGV4XG59O1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBFTVBUWV9TVFJJTkcgfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5pbXBvcnQgeyBmaXJzdCwgc2Vjb25kLCBsYXN0IH0gZnJvbSBcIi4uL3V0aWxpdGllcy9hcnJheVwiO1xuXG5leHBvcnQgZnVuY3Rpb24gaXNQYXRoTmFtZShwYXRoKSB7XG4gIHBhdGggPSBwYXRoLnJlcGxhY2UoL15cXC8vLCBFTVBUWV9TVFJJTkcpLnJlcGxhY2UoL1xcLyQvLCBFTVBUWV9TVFJJTkcpOyAvLy9cblxuICBjb25zdCBwYXRoTmFtZSA9ICgvXFwvLy50ZXN0KHBhdGgpID09PSBmYWxzZSk7XG5cbiAgcmV0dXJuIHBhdGhOYW1lO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNQYXRoVG9wbW9zdE5hbWUocGF0aCkge1xuICBjb25zdCBwYXRoTmFtZSA9IGlzUGF0aE5hbWUocGF0aCksXG4gICAgICAgIHBhdGhBYnNvbHV0ZVBhdGggPSBpc1BhdGhBYnNvbHV0ZVBhdGgocGF0aCksXG4gICAgICAgIHBhdGhUb3Btb3N0TmFtZSA9IChwYXRoTmFtZSAmJiBwYXRoQWJzb2x1dGVQYXRoKTtcblxuICByZXR1cm4gcGF0aFRvcG1vc3ROYW1lO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNQYXRoUmVsYXRpdmVQYXRoKHBhdGgpIHtcbiAgY29uc3QgcGF0aFJlbGF0aXZlUGF0aCA9ICEvXlxcLy8udGVzdChwYXRoKTtcblxuICByZXR1cm4gcGF0aFJlbGF0aXZlUGF0aDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzUGF0aEFic29sdXRlUGF0aChwYXRoKSB7XG4gIGNvbnN0IHBhdGhBYnNvbHV0ZVBhdGggPSAvXlxcLy8udGVzdChwYXRoKTtcblxuICByZXR1cm4gcGF0aEFic29sdXRlUGF0aDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzVG9wbW9zdE5hbWVJbkFic29sdXRlUGF0aCh0b3Btb3N0TmFtZSwgYWJzb2x1dGVQYXRoKSB7XG4gIGNvbnN0IHJlZ0V4cCA9IG5ldyBSZWdFeHAoYF4ke3RvcG1vc3ROYW1lfSg/OlxcXFwvLispPyRgKSxcbiAgICAgICAgdG9wbW9zdE5hbWVJbkFic29sdXRlUGF0aCA9IHJlZ0V4cC50ZXN0KGFic29sdXRlUGF0aCk7XG5cbiAgcmV0dXJuIHRvcG1vc3ROYW1lSW5BYnNvbHV0ZVBhdGhcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvbWJpbmVQYXRocyhwYXRoLCByZWxhdGl2ZVBhdGgpIHtcbiAgbGV0IGNvbWJpbmVkUGF0aCA9IG51bGw7XG5cbiAgY29uc3QgcGF0aE5hbWVzID0gcGF0aC5zcGxpdCgvXFwvLyksXG4gICAgICAgIHJlbGF0aXZlUGF0aE5hbWVzID0gcmVsYXRpdmVQYXRoLnNwbGl0KC9cXC8vKTtcblxuICBsZXQgbGFzdFBhdGhOYW1lLFxuICAgICAgZmlyc3RSZWxhdGl2ZVBhdGhOYW1lID0gZmlyc3QocmVsYXRpdmVQYXRoTmFtZXMpO1xuXG4gIGlmIChmaXJzdFJlbGF0aXZlUGF0aE5hbWUgPT09IFwiLlwiKSB7XG4gICAgcmVsYXRpdmVQYXRoTmFtZXMuc2hpZnQoKTtcbiAgfVxuXG4gIGZpcnN0UmVsYXRpdmVQYXRoTmFtZSA9IGZpcnN0KHJlbGF0aXZlUGF0aE5hbWVzKTtcbiAgbGFzdFBhdGhOYW1lID0gbGFzdChwYXRoTmFtZXMpO1xuXG4gIHdoaWxlICgoZmlyc3RSZWxhdGl2ZVBhdGhOYW1lID09PSBcIi4uXCIpICYmIChsYXN0UGF0aE5hbWUgIT09IHVuZGVmaW5lZCkpIHtcbiAgICByZWxhdGl2ZVBhdGhOYW1lcy5zaGlmdCgpO1xuICAgIHBhdGhOYW1lcy5wb3AoKTtcblxuICAgIGZpcnN0UmVsYXRpdmVQYXRoTmFtZSA9IGZpcnN0KHJlbGF0aXZlUGF0aE5hbWVzKTtcbiAgICBsYXN0UGF0aE5hbWUgPSBsYXN0KHBhdGhOYW1lcyk7XG4gIH1cblxuICBpZiAobGFzdFBhdGhOYW1lICE9PSB1bmRlZmluZWQpIHtcbiAgICBjb25zdCBjb21iaW5lZFBhdGhOYW1lcyA9IFtdLmNvbmNhdChwYXRoTmFtZXMpLmNvbmNhdChyZWxhdGl2ZVBhdGhOYW1lcyk7XG5cbiAgICBjb21iaW5lZFBhdGggPSBjb21iaW5lZFBhdGhOYW1lcy5qb2luKFwiL1wiKTtcbiAgfVxuXG4gIHJldHVybiBjb21iaW5lZFBhdGg7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb25jYXRlbmF0ZVBhdGhzKHBhdGgsIHJlbGF0aXZlUGF0aCwgLi4ucmVtYWluaW5nQXJndW1lbnRzKSB7XG4gIGxldCBjb25jYXRlbmF0ZWRQYXRoO1xuXG4gIHBhdGggPSBwYXRoLnJlcGxhY2UoL1xcLyQvLCBFTVBUWV9TVFJJTkcpOyAgLy8vXG5cbiAgY29uY2F0ZW5hdGVkUGF0aCA9IGAke3BhdGh9LyR7cmVsYXRpdmVQYXRofWA7XG5cbiAgY29uc3QgcmVtYWluaW5nQUFyZ3VtZW50c0xlbmd0aCA9IHJlbWFpbmluZ0FyZ3VtZW50cy5sZW5ndGg7XG5cbiAgaWYgKHJlbWFpbmluZ0FBcmd1bWVudHNMZW5ndGggPiAwKSB7XG4gICAgY29uc3QgcGF0aCA9IGNvbmNhdGVuYXRlZFBhdGgsICAvLy9cbiAgICAgICAgICByZWxhdGl2ZVBhdGggPSByZW1haW5pbmdBcmd1bWVudHMuc2hpZnQoKTtcblxuICAgIGNvbmNhdGVuYXRlZFBhdGggPSBjb25jYXRlbmF0ZVBhdGhzKHBhdGgsIHJlbGF0aXZlUGF0aCwgLi4ucmVtYWluaW5nQXJndW1lbnRzKTtcbiAgfVxuXG4gIHJldHVybiBjb25jYXRlbmF0ZWRQYXRoO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYm90dG9tbW9zdE5hbWVGcm9tUGF0aChwYXRoKSB7XG4gIGxldCBib3R0b21tb3N0TmFtZSA9IG51bGw7XG5cbiAgY29uc3QgbWF0Y2hlcyA9IHBhdGgubWF0Y2goL14uKlxcLyhbXlxcL10rXFwvPykkLyk7XG5cbiAgaWYgKG1hdGNoZXMgIT09IG51bGwpIHtcbiAgICBjb25zdCBzZWNvbmRNYXRjaCA9IHNlY29uZChtYXRjaGVzKTtcblxuICAgIGJvdHRvbW1vc3ROYW1lID0gc2Vjb25kTWF0Y2g7ICAvLy9cbiAgfVxuXG4gIHJldHVybiBib3R0b21tb3N0TmFtZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRvcG1vc3REaXJlY3RvcnlQYXRoRnJvbVBhdGgocGF0aCkge1xuICBjb25zdCBtYXRjaGVzID0gcGF0aC5tYXRjaCgvXiguKylcXC9bXlxcL10rXFwvPyQvKSxcbiAgICAgICAgc2Vjb25kTWF0Y2ggPSBzZWNvbmQobWF0Y2hlcyksXG4gICAgICAgIHRvcG1vc3REaXJlY3RvcnlQYXRoID0gc2Vjb25kTWF0Y2g7IC8vL1xuXG4gIHJldHVybiB0b3Btb3N0RGlyZWN0b3J5UGF0aDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRvcG1vc3REaXJlY3RvcnlOYW1lRnJvbVBhdGgocGF0aCkge1xuICBsZXQgdG9wbW9zdERpcmVjdG9yeU5hbWUgPSBudWxsO1xuXG4gIGNvbnN0IG1hdGNoZXMgPSBwYXRoLm1hdGNoKC9eKFteXFwvXSspXFwvLiskLyk7XG5cbiAgaWYgKG1hdGNoZXMgIT09IG51bGwpIHtcbiAgICBjb25zdCBzZWNvbmRNYXRjaCA9IHNlY29uZChtYXRjaGVzKTtcblxuICAgIHRvcG1vc3REaXJlY3RvcnlOYW1lID0gc2Vjb25kTWF0Y2g7ICAvLy9cbiAgfVxuXG4gIHJldHVybiB0b3Btb3N0RGlyZWN0b3J5TmFtZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBhdGhXaXRob3V0Qm90dG9tbW9zdE5hbWVGcm9tUGF0aChwYXRoKSB7XG4gIGxldCBwYXRoV2l0aG91dEJvdHRvbW1vc3ROYW1lID0gbnVsbDtcblxuICBjb25zdCBtYXRjaGVzID0gcGF0aC5tYXRjaCgvXiguKilcXC9bXlxcL10rXFwvPyQvKTtcblxuICBpZiAobWF0Y2hlcyAhPT0gbnVsbCkge1xuICAgIGNvbnN0IHNlY29uZE1hdGNoID0gc2Vjb25kKG1hdGNoZXMpO1xuXG4gICAgcGF0aFdpdGhvdXRCb3R0b21tb3N0TmFtZSA9IHNlY29uZE1hdGNoOyAvLy9cbiAgfVxuXG4gIHJldHVybiBwYXRoV2l0aG91dEJvdHRvbW1vc3ROYW1lO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcGF0aFdpdGhvdXRUb3Btb3N0RGlyZWN0b3J5TmFtZUZyb21QYXRoKHBhdGgpIHtcbiAgbGV0IHBhdGhXaXRob3V0VG9wbW9zdERpcmVjdG9yeU5hbWUgPSBudWxsO1xuXG4gIGNvbnN0IG1hdGNoZXMgPSBwYXRoLm1hdGNoKC9eW15cXC9dK1xcLyguKykkLyk7XG5cbiAgaWYgKG1hdGNoZXMgIT09IG51bGwpIHtcbiAgICBjb25zdCBzZWNvbmRNYXRjaCA9IHNlY29uZChtYXRjaGVzKTtcblxuICAgIHBhdGhXaXRob3V0VG9wbW9zdERpcmVjdG9yeU5hbWUgPSBzZWNvbmRNYXRjaDtcbiAgfVxuXG4gIHJldHVybiBwYXRoV2l0aG91dFRvcG1vc3REaXJlY3RvcnlOYW1lO1xufVxuXG5leHBvcnQgZGVmYXVsdCB7XG4gIGlzUGF0aE5hbWUsXG4gIGlzUGF0aFRvcG1vc3ROYW1lLFxuICBpc1BhdGhSZWxhdGl2ZVBhdGgsXG4gIGlzUGF0aEFic29sdXRlUGF0aCxcbiAgaXNUb3Btb3N0TmFtZUluQWJzb2x1dGVQYXRoLFxuICBjb21iaW5lUGF0aHMsXG4gIGNvbmNhdGVuYXRlUGF0aHMsXG4gIGJvdHRvbW1vc3ROYW1lRnJvbVBhdGgsXG4gIHRvcG1vc3REaXJlY3RvcnlQYXRoRnJvbVBhdGgsXG4gIHRvcG1vc3REaXJlY3RvcnlOYW1lRnJvbVBhdGgsXG4gIHBhdGhXaXRob3V0Qm90dG9tbW9zdE5hbWVGcm9tUGF0aCxcbiAgcGF0aFdpdGhvdXRUb3Btb3N0RGlyZWN0b3J5TmFtZUZyb21QYXRoXG59O1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBPQkpFQ1RfT0JKRUNUIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuaW1wb3J0IHsgQVJSQVlfSlNPTl9UWVBFLFxuICAgICAgICAgT0JKRUNUX0pTT05fVFlQRSxcbiAgICAgICAgIFNUUklOR19KU09OX1RZUEUsXG4gICAgICAgICBOVU1CRVJfSlNPTl9UWVBFLFxuICAgICAgICAgQk9PTEVBTl9KU09OX1RZUEUsXG4gICAgICAgICBQUklNSVRJVkVfSlNPTl9UWVBFIH0gZnJvbSBcIi4uL2pzb25UeXBlc1wiO1xuXG5leHBvcnQgZnVuY3Rpb24gdHlwZU9mKGpzb24pIHtcbiAgbGV0IHR5cGU7XG5cbiAgY29uc3QgYXJyYXkgPSBpc0FycmF5KGpzb24pLFxuICAgICAgICBvYmplY3QgPSBpc09iamVjdChqc29uKSxcbiAgICAgICAgcHJpbWl0aXZlID0gaXNQcmltaXRpdmUoanNvbik7XG5cbiAgaWYgKGZhbHNlKSB7XG4gICAgLy8vXG4gIH0gZWxzZSBpZiAoYXJyYXkpIHtcbiAgICB0eXBlID0gQVJSQVlfSlNPTl9UWVBFO1xuICB9IGVsc2UgaWYgKG9iamVjdCkge1xuICAgIHR5cGUgPSBPQkpFQ1RfSlNPTl9UWVBFO1xuICB9IGVsc2UgaWYgKHByaW1pdGl2ZSkge1xuICAgIHR5cGUgPSBQUklNSVRJVkVfSlNPTl9UWVBFO1xuICB9XG5cbiAgcmV0dXJuIHR5cGU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc051bGwoanNvbikge1xuICBjb25zdCBfbnVsbCA9IChqc29uID09PSBudWxsKTtcblxuICByZXR1cm4gX251bGw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0FycmF5KGpzb24pIHtcbiAgY29uc3QgYXJyYXkgPSBBcnJheS5pc0FycmF5KGpzb24pO1xuXG4gIHJldHVybiBhcnJheTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzT2JqZWN0KGpzb24pIHtcbiAgY29uc3Qgb2JqZWN0ID0gKE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChqc29uKSA9PT0gT0JKRUNUX09CSkVDVCk7XG5cbiAgcmV0dXJuIG9iamVjdDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzU3RyaW5nKGpzb24pIHtcbiAgY29uc3Qgc3RyaW5nID0gKHR5cGVvZiBqc29uID09PSBTVFJJTkdfSlNPTl9UWVBFKTtcblxuICByZXR1cm4gc3RyaW5nO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNOdW1iZXIoanNvbikge1xuICBjb25zdCBudW1iZXIgPSAodHlwZW9mIGpzb24gPT09IE5VTUJFUl9KU09OX1RZUEUpO1xuXG4gIHJldHVybiBudW1iZXI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0Jvb2xlYW4oanNvbikge1xuICBjb25zdCBib29sZWFuID0gKHR5cGVvZiBqc29uID09PSBCT09MRUFOX0pTT05fVFlQRSk7XG5cbiAgcmV0dXJuIGJvb2xlYW47XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc1ByaW1pdGl2ZShqc29uKSB7XG4gIGNvbnN0IF9udWxsID0gaXNOdWxsKGpzb24pLFxuICAgICAgICBzdHJpbmcgPSBpc1N0cmluZyhqc29uKSxcbiAgICAgICAgbnVtYmVyID0gaXNOdW1iZXIoanNvbiksXG4gICAgICAgIGJvb2xlYW4gPSBpc0Jvb2xlYW4oanNvbiksXG4gICAgICAgIHByaW1pdGl2ZSA9IChfbnVsbCB8fCBzdHJpbmcgfHwgbnVtYmVyIHx8IGJvb2xlYW4pO1xuXG4gIHJldHVybiBwcmltaXRpdmU7XG59XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgdHlwZU9mLFxuICBpc051bGwsXG4gIGlzQXJyYXksXG4gIGlzT2JqZWN0LFxuICBpc1N0cmluZyxcbiAgaXNOdW1iZXIsXG4gIGlzQm9vbGVhbixcbiAgaXNQcmltaXRpdmVcbn07XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IHNlY29uZCB9IGZyb20gXCIuLi91dGlsaXRpZXMvYXJyYXlcIjtcbmltcG9ydCB7IEVNUFRZX1NUUklORyB9IGZyb20gXCIuLi9jb25zdGFudHNcIjtcbmltcG9ydCB7IENPTE9OX0NIQVJBQ1RFUiwgQU1QRVJTQU5EX0NIQVJBQ1RFUiB9IGZyb20gXCIuLi9jaGFyYWN0ZXJzXCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBvdmVyd3JpdGUoaGVhZGVycywgbmFtZSwgdmFsdWUpIHtcbiAgY29uc3QgbG93ZXJDYXNlTmFtZSA9IG5hbWUudG9Mb3dlckNhc2UoKSxcbiAgICAgICAgZXhpc3RpbmdOYW1lcyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzKGhlYWRlcnMpLCAgLy8vXG4gICAgICAgIGV4aXN0aW5nTmFtZSA9IGV4aXN0aW5nTmFtZXMuZmluZCgoZXhpc3RpbmdOYW1lKSA9PiB7XG4gICAgICAgICAgY29uc3QgZXhpc3RpbmdMb3dlckNhc2VOYW1lID0gZXhpc3RpbmdOYW1lLnRvTG93ZXJDYXNlKCk7XG5cbiAgICAgICAgICBpZiAoZXhpc3RpbmdMb3dlckNhc2VOYW1lID09PSBsb3dlckNhc2VOYW1lKSB7XG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pIHx8IG51bGw7XG5cbiAgaWYgKGV4aXN0aW5nTmFtZSAhPT0gbnVsbCkge1xuICAgIGhlYWRlcnNbZXhpc3RpbmdOYW1lXSA9IHZhbHVlO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1bmRlcndyaXRlKGhlYWRlcnMsIG5hbWUsIHZhbHVlKSB7XG4gIGNvbnN0IGxvd2VyQ2FzZU5hbWUgPSBuYW1lLnRvTG93ZXJDYXNlKCksXG4gICAgICAgIGV4aXN0aW5nTmFtZXMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcyhoZWFkZXJzKSwgIC8vL1xuICAgICAgICBleGlzdGluZ05hbWUgPSBleGlzdGluZ05hbWVzLmZpbmQoKGV4aXN0aW5nTmFtZSkgPT4ge1xuICAgICAgICAgIGNvbnN0IGV4aXN0aW5nTG93ZXJDYXNlTmFtZSA9IGV4aXN0aW5nTmFtZS50b0xvd2VyQ2FzZSgpO1xuXG4gICAgICAgICAgaWYgKGV4aXN0aW5nTG93ZXJDYXNlTmFtZSA9PT0gbG93ZXJDYXNlTmFtZSkge1xuICAgICAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICAgICAgfVxuICAgICAgICB9KSB8fCBudWxsO1xuXG4gIGlmIChleGlzdGluZ05hbWUgPT09IG51bGwpIHtcbiAgICBoZWFkZXJzW25hbWVdID0gdmFsdWU7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBvcnRGcm9tSG9zdChob3N0KSB7XG4gIGxldCBwb3J0O1xuXG4gIGNvbnN0IG1hdGNoZXMgPSBob3N0Lm1hdGNoKC9eaHR0cHM/OlxcL1xcLyhbXlxcL10rKS8pLFxuICAgICAgICBzZWNvbmRNYXRjaCA9IHNlY29uZChtYXRjaGVzKSxcbiAgICAgICAgaW5kZXggPSBzZWNvbmRNYXRjaC5pbmRleE9mKENPTE9OX0NIQVJBQ1RFUik7XG5cbiAgaWYgKGluZGV4ID09PSAtMSkge1xuICAgIGNvbnN0IHNlY3VyZSA9IHNlY3VyZUZyb21Ib3N0KGhvc3QpO1xuXG4gICAgcG9ydCA9IHNlY3VyZSA/IDQ0MyA6IDgwOyAvLy9cbiAgfSBlbHNlIHtcbiAgICBjb25zdCBzdGFydCA9IGluZGV4ICsgMSxcbiAgICAgICAgICBwb3J0U3RyaW5nID0gc2Vjb25kTWF0Y2guc3Vic3RyaW5nKHN0YXJ0KTtcblxuICAgIHBvcnQgPSBOdW1iZXIocG9ydFN0cmluZyk7XG4gIH1cblxuICByZXR1cm4gcG9ydDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNlY3VyZUZyb21Ib3N0KGhvc3QpIHtcbiAgY29uc3Qgc2VjdXJlID0gL15odHRwczpcXC9cXC8vLnRlc3QoaG9zdCk7XG5cbiAgcmV0dXJuIHNlY3VyZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhvc3RuYW1lRnJvbUhvc3QoaG9zdCkge1xuICBjb25zdCBtYXRjaGVzID0gaG9zdC5tYXRjaCgvXmh0dHBzPzpcXC9cXC8oW146XFwvXSspLyksXG4gICAgICAgIHNlY29uZE1hdGNoID0gc2Vjb25kKG1hdGNoZXMpLFxuICAgICAgICBob3N0bmFtZSA9IHNlY29uZE1hdGNoOyAvLy9cblxuICByZXR1cm4gaG9zdG5hbWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBxdWVyeVN0cmluZ0Zyb21RdWVyeShxdWVyeSkge1xuICBjb25zdCBuYW1lcyA9IE9iamVjdC5rZXlzKHF1ZXJ5KSxcbiAgICAgICAgbmFtZXNMZW5ndGggPSBuYW1lcy5sZW5ndGgsXG4gICAgICAgIGxhc3RJbmRleCA9IG5hbWVzTGVuZ3RoIC0gMSxcbiAgICAgICAgcXVlcnlTdHJpbmcgPSBuYW1lcy5yZWR1Y2UoKHF1ZXJ5U3RyaW5nLCBuYW1lLCBpbmRleCkgPT4ge1xuICAgICAgICAgIGNvbnN0IHZhbHVlID0gcXVlcnlbbmFtZV0sXG4gICAgICAgICAgICAgICAgZW5jb2RlZE5hbWUgPSBlbmNvZGVVUklDb21wb25lbnQobmFtZSksXG4gICAgICAgICAgICAgICAgZW5jb2RlZFZhbHVlID0gZW5jb2RlVVJJQ29tcG9uZW50KHZhbHVlKSxcbiAgICAgICAgICAgICAgICBhbXBlcnNhbmRPck5vdGhpbmcgPSAoaW5kZXggIT09IGxhc3RJbmRleCkgP1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgQU1QRVJTQU5EX0NIQVJBQ1RFUiA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIEVNUFRZX1NUUklORztcbiAgXG4gICAgICAgICAgcXVlcnlTdHJpbmcgKz0gYCR7ZW5jb2RlZE5hbWV9PSR7ZW5jb2RlZFZhbHVlfSR7YW1wZXJzYW5kT3JOb3RoaW5nfWA7XG4gIFxuICAgICAgICAgIHJldHVybiBxdWVyeVN0cmluZztcbiAgICAgICAgfSwgRU1QVFlfU1RSSU5HKTtcblxuICByZXR1cm4gcXVlcnlTdHJpbmc7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1cmxGcm9tSG9zdFVSSUFuZFF1ZXJ5KGhvc3QsIHVyaSwgcXVlcnkpIHtcbiAgY29uc3QgcXVlcnlTdHJpbmcgPSBxdWVyeVN0cmluZ0Zyb21RdWVyeShxdWVyeSksXG4gICAgICAgIHVybCA9IChxdWVyeVN0cmluZyA9PT0gRU1QVFlfU1RSSU5HKSA/XG4gICAgICAgICAgICAgICAgYCR7aG9zdH0ke3VyaX1gIDpcbiAgICAgICAgICAgICAgICAgIGAke2hvc3R9JHt1cml9PyR7cXVlcnlTdHJpbmd9YDtcblxuICByZXR1cm4gdXJsO1xufVxuXG5leHBvcnQgZGVmYXVsdCB7XG4gIG92ZXJ3cml0ZSxcbiAgdW5kZXJ3cml0ZSxcbiAgcG9ydEZyb21Ib3N0LFxuICBzZWN1cmVGcm9tSG9zdCxcbiAgaG9zdG5hbWVGcm9tSG9zdCxcbiAgcXVlcnlTdHJpbmdGcm9tUXVlcnksXG4gIHVybEZyb21Ib3N0VVJJQW5kUXVlcnlcbn07XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBzdHJsZW4oc3RyaW5nKSB7XG4gIGxldCBsZW5ndGggPSAwO1xuXG4gIGZvciAoY29uc3QgXyBvZiBzdHJpbmcpIHtcbiAgICBsZW5ndGgrKztcbiAgfVxuXG4gIHJldHVybiBsZW5ndGg7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzdHJjbXAoc3RyaW5nQSwgc3RyaW5nQikge1xuICBsZXQgZGlmZmVyZW5jZSA9IDA7XG5cbiAgbGV0IG5haXZlSW5kZXhBID0gMCxcbiAgICAgIG5haXZlSW5kZXhCID0gMDtcblxuICBjb25zdCBzdHJpbmdBTmFpdmVMZW5ndGggPSBzdHJpbmdBLmxlbmd0aCxcbiAgICAgICAgc3RyaW5nQk5haXZlTGVuZ3RoID0gc3RyaW5nQi5sZW5ndGg7XG5cbiAgd2hpbGUgKChuYWl2ZUluZGV4QSA8IHN0cmluZ0FOYWl2ZUxlbmd0aCkgfHwgKG5haXZlSW5kZXhCIDwgc3RyaW5nQk5haXZlTGVuZ3RoKSkge1xuICAgIGNvbnN0IGNvZGVQb2ludEEgPSAobmFpdmVJbmRleEEgPCBzdHJpbmdBTmFpdmVMZW5ndGgpID9cbiAgICAgICAgICAgICAgICAgICAgICAgICBzdHJpbmdBLmNvZGVQb2ludEF0KG5haXZlSW5kZXhBKSA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAwLFxuICAgICAgICAgIGNvZGVQb2ludEIgPSAobmFpdmVJbmRleEIgPCBzdHJpbmdCTmFpdmVMZW5ndGgpID9cbiAgICAgICAgICAgICAgICAgICAgICAgICBzdHJpbmdCLmNvZGVQb2ludEF0KG5haXZlSW5kZXhCKSA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAwO1xuXG4gICAgZGlmZmVyZW5jZSA9IChjb2RlUG9pbnRBIC0gY29kZVBvaW50Qik7XG5cbiAgICBpZiAoZGlmZmVyZW5jZSAhPT0gMCkge1xuICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgbmFpdmVJbmRleEEgKz0gKGNvZGVQb2ludEEgPiAweEZGRkYpID9cbiAgICAgICAgICAgICAgICAyIDpcbiAgICAgICAgICAgICAgICAgIDE7XG5cbiAgICBuYWl2ZUluZGV4QiArPSAoY29kZVBvaW50QiA+IDB4RkZGRikgP1xuICAgICAgICAgICAgICAgIDIgOlxuICAgICAgICAgICAgICAgICAgMTtcbiAgfVxuXG4gIHJldHVybiBkaWZmZXJlbmNlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaW5kZXhPZihzdHJpbmcsIHNlYXJjaFN0cmluZykge1xuICBsZXQgaW5kZXggPSAtMTtcblxuICBjb25zdCBzZWFyY2hTdHJpbmdMZW5ndGggPSBzZWFyY2hTdHJpbmcubGVuZ3RoO1xuXG4gIGlmIChzZWFyY2hTdHJpbmdMZW5ndGggPiAwKSB7XG4gICAgY29uc3Qgb3V0ZXJOYWl2ZUluZGV4ID0gc3RyaW5nLmluZGV4T2Yoc2VhcmNoU3RyaW5nKTtcblxuICAgIGlmIChvdXRlck5haXZlSW5kZXggPiAtMSkge1xuICAgICAgaW5kZXggPSAwO1xuXG4gICAgICBsZXQgaW5uZXJOYWl2ZUluZGV4ID0gMDtcblxuICAgICAgd2hpbGUgKGlubmVyTmFpdmVJbmRleCA8IG91dGVyTmFpdmVJbmRleCkge1xuICAgICAgICBjb25zdCBjaGFyQ29kZSA9IHN0cmluZy5jaGFyQ29kZUF0KGlubmVyTmFpdmVJbmRleCk7XG5cbiAgICAgICAgaW5uZXJOYWl2ZUluZGV4ICs9ICgoY2hhckNvZGUgPj0gMHhEODAwKSAmJiAoY2hhckNvZGUgPD0gMHhEQkZGKSkgP1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgICAyIDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAxO1xuXG4gICAgICAgIGluZGV4Kys7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGluZGV4O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc3Vic3RyaW5nKHN0cmluZywgc3RhcnQsIGVuZCA9IEluZmluaXR5KSB7XG4gIGNvbnN0IHN0cmluZ05haXZlTGVuZ3RoID0gc3RyaW5nLmxlbmd0aDtcblxuICBsZXQgaW5kZXggPSAwLFxuICAgICAgbmFpdmVJbmRleCA9IDAsXG4gICAgICBuYWl2ZVN0YXJ0ID0gc3RyaW5nTmFpdmVMZW5ndGgsIC8vL1xuICAgICAgbmFpdmVFbmQgPSBzdHJpbmdOYWl2ZUxlbmd0aDsgLy8vXG5cbiAgd2hpbGUgKG5haXZlSW5kZXggPCBzdHJpbmdOYWl2ZUxlbmd0aCkge1xuICAgIGlmIChpbmRleCA9PT0gc3RhcnQpIHtcbiAgICAgIG5haXZlU3RhcnQgPSBuYWl2ZUluZGV4OyAgLy8vXG4gICAgfVxuXG4gICAgaWYgKGluZGV4ID09PSBlbmQpIHtcbiAgICAgIG5haXZlRW5kID0gbmFpdmVJbmRleDsgIC8vL1xuXG4gICAgICBicmVhaztcbiAgICB9XG5cbiAgICBjb25zdCBjaGFyQ29kZSA9IHN0cmluZy5jaGFyQ29kZUF0KG5haXZlSW5kZXgpO1xuXG4gICAgbmFpdmVJbmRleCArPSAoKGNoYXJDb2RlID49IDB4RDgwMCkgJiYgKGNoYXJDb2RlIDw9IDB4REJGRikpID9cbiAgICAgICAgICAgICAgICAgICAgMiA6XG4gICAgICAgICAgICAgICAgICAgICAgMTtcblxuICAgIGluZGV4Kys7XG4gIH1cblxuICBpZiAoaW5kZXggPT09IHN0YXJ0KSB7XG4gICAgbmFpdmVTdGFydCA9IG5haXZlSW5kZXg7ICAvLy9cbiAgfVxuXG4gIGlmIChpbmRleCA9PT0gZW5kKSB7XG4gICAgbmFpdmVFbmQgPSBuYWl2ZUluZGV4OyAgLy8vXG4gIH1cblxuICBjb25zdCBzdWJzdHJpbmcgPSBzdHJpbmcuc3Vic3RyaW5nKG5haXZlU3RhcnQsIG5haXZlRW5kKTtcblxuICByZXR1cm4gc3Vic3RyaW5nO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNTdHJpbmdVcHBlckNhc2Uoc3RyaW5nKSB7XG4gIGNvbnN0IHVwcGVyQ2FzZVN0cmluZyA9IHN0cmluZy50b1VwcGVyQ2FzZSgpLFxuICAgICAgICBzdHJpbmdVcHBlckNhc2UgPSAoc3RyaW5nID09PSB1cHBlckNhc2VTdHJpbmcpO1xuXG4gIHJldHVybiBzdHJpbmdVcHBlckNhc2U7XG59XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgc3RyY21wLFxuICBzdHJsZW4sXG4gIGluZGV4T2YsXG4gIHN1YnN0cmluZyxcbiAgaXNTdHJpbmdVcHBlckNhc2Vcbn07XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBtaWdyYXRlKGpzb24sIG1pZ3JhdGlvbk1hcCwgbGF0ZXN0VmVyc2lvbikge1xuICBsZXQgeyB2ZXJzaW9uIH0gPSBqc29uO1xuXG4gIHdoaWxlICh2ZXJzaW9uICE9PSBsYXRlc3RWZXJzaW9uKSB7XG4gICAgY29uc3QgbWlncmF0ZUZ1bmN0aW9uID0gbWlncmF0aW9uTWFwW3ZlcnNpb25dO1xuXG4gICAganNvbiA9IG1pZ3JhdGVGdW5jdGlvbihqc29uKTtcblxuICAgICh7IHZlcnNpb24gfSA9IGpzb24pO1xuICB9XG5cbiAgcmV0dXJuIGpzb247XG59XG5cbmV4cG9ydCBkZWZhdWx0IHtcbiAgbWlncmF0ZVxufTtcbiIsICJcInVzZSBzdHJpY3RcIjtcclxuXHJcbmV4cG9ydCBmdW5jdGlvbiB3aGlsc3Qob3BlcmF0aW9uLCBkb25lLCBjb250ZXh0KSB7XHJcbiAgZnVuY3Rpb24gbmV4dChpbmRleCkge1xyXG4gICAgb3BlcmF0aW9uKCgpID0+IHtcclxuICAgICAgbmV4dChpbmRleCArIDEpO1xyXG4gICAgfSwgZG9uZSwgY29udGV4dCwgaW5kZXgpO1xyXG4gIH1cclxuXHJcbiAgY29uc3QgaW5kZXggPSAwO1xyXG5cclxuICBuZXh0KGluZGV4KTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGZvckVhY2goYXJyYXksIG9wZXJhdGlvbiwgZG9uZSwgY29udGV4dCkge1xyXG4gIGNvbnN0IGxlbmd0aCA9IGFycmF5Lmxlbmd0aDsgIC8vL1xyXG5cclxuICBmdW5jdGlvbiBuZXh0KGluZGV4KSB7XHJcbiAgICBpZiAoaW5kZXggPT09IGxlbmd0aCkge1xyXG4gICAgICBkb25lKCk7XHJcblxyXG4gICAgICByZXR1cm47XHJcbiAgICB9XHJcblxyXG4gICAgY29uc3QgZWxlbWVudCA9IGFycmF5W2luZGV4XTtcclxuXHJcbiAgICBvcGVyYXRpb24oZWxlbWVudCwgKCkgPT4ge1xyXG4gICAgICBuZXh0KGluZGV4ICsgMSk7XHJcbiAgICB9LCBkb25lLCBjb250ZXh0LCBpbmRleCk7XHJcbiAgfVxyXG5cclxuICBjb25zdCBpbmRleCA9IDA7XHJcblxyXG4gIG5leHQoaW5kZXgpO1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gc2VxdWVuY2Uob3BlcmF0aW9ucywgZG9uZSwgY29udGV4dCkge1xyXG4gIGNvbnN0IGxlbmd0aCA9IG9wZXJhdGlvbnMubGVuZ3RoOyAgLy8vXHJcblxyXG4gIGZ1bmN0aW9uIG5leHQoaW5kZXgpIHtcclxuICAgIGlmIChpbmRleCA9PT0gbGVuZ3RoKSB7XHJcbiAgICAgIGRvbmUoKTtcclxuXHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBvcGVyYXRpb24gPSBvcGVyYXRpb25zW2luZGV4XTtcclxuXHJcbiAgICBvcGVyYXRpb24oKCkgPT4ge1xyXG4gICAgICBuZXh0KGluZGV4ICsgMSk7XHJcbiAgICB9LCBkb25lLCBjb250ZXh0LCBpbmRleCk7XHJcbiAgfVxyXG5cclxuICBjb25zdCBpbmRleCA9IDA7XHJcblxyXG4gIG5leHQoaW5kZXgpO1xyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gZXZlbnR1YWxseShvcGVyYXRpb25zLCBkb25lLCBjb250ZXh0KSB7XHJcbiAgY29uc3QgbGVuZ3RoID0gb3BlcmF0aW9ucy5sZW5ndGg7XHJcblxyXG4gIGlmIChsZW5ndGggPT09IDApIHtcclxuICAgIGRvbmUoKTtcclxuXHJcbiAgICByZXR1cm47XHJcbiAgfVxyXG5cclxuICBsZXQgY291bnQgPSAwO1xyXG5cclxuICBmdW5jdGlvbiBuZXh0KCkge1xyXG4gICAgY291bnQrKztcclxuXHJcbiAgICBjb25zdCB0ZXJtaW5hdGUgPSAoY291bnQgPT09IGxlbmd0aCk7XHJcblxyXG4gICAgaWYgKHRlcm1pbmF0ZSkge1xyXG4gICAgICBkb25lKCk7XHJcbiAgICB9XHJcbiAgfVxyXG5cclxuICBvcGVyYXRpb25zLmZvckVhY2goKG9wZXJhdGlvbiwgaW5kZXgpID0+IHtcclxuICAgIG9wZXJhdGlvbihuZXh0LCBkb25lLCBjb250ZXh0LCBpbmRleCk7XHJcbiAgfSk7XHJcbn1cclxuXHJcbmV4cG9ydCBmdW5jdGlvbiByZXBlYXRlZGx5KG9wZXJhdGlvbiwgbGVuZ3RoLCBkb25lLCBjb250ZXh0KSB7XHJcbiAgaWYgKGxlbmd0aCA9PT0gMCkge1xyXG4gICAgZG9uZSgpO1xyXG5cclxuICAgIHJldHVybjtcclxuICB9XHJcblxyXG4gIGxldCBjb3VudCA9IDA7XHJcblxyXG4gIGZ1bmN0aW9uIG5leHQoKSB7XHJcbiAgICBjb3VudCsrO1xyXG5cclxuICAgIGNvbnN0IHRlcm1pbmF0ZSA9IChjb3VudCA9PT0gbGVuZ3RoKTtcclxuXHJcbiAgICBpZiAodGVybWluYXRlKSB7XHJcbiAgICAgIGRvbmUoKTtcclxuICAgIH1cclxuICB9XHJcblxyXG4gIGZvciAobGV0IGluZGV4ID0gMDsgaW5kZXggPCBsZW5ndGg7IGluZGV4KyspIHtcclxuICAgIG9wZXJhdGlvbihuZXh0LCBkb25lLCBjb250ZXh0LCBpbmRleCk7XHJcbiAgfVxyXG59XHJcblxyXG5leHBvcnQgZnVuY3Rpb24gZm9yd2FyZHNGb3JFYWNoKGFycmF5LCBvcGVyYXRpb24sIGRvbmUsIGNvbnRleHQpIHtcclxuICBjb25zdCBsZW5ndGggPSBhcnJheS5sZW5ndGg7ICAvLy9cclxuXHJcbiAgZnVuY3Rpb24gbmV4dChpbmRleCkge1xyXG4gICAgaWYgKGluZGV4ID09PSBsZW5ndGgpIHtcclxuICAgICAgZG9uZSgpO1xyXG5cclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG5cclxuICAgIGNvbnN0IGVsZW1lbnQgPSBhcnJheVtpbmRleF07XHJcblxyXG4gICAgb3BlcmF0aW9uKGVsZW1lbnQsICgpID0+IHtcclxuICAgICAgbmV4dChpbmRleCArIDEpO1xyXG4gICAgfSwgZG9uZSwgY29udGV4dCwgaW5kZXgpO1xyXG4gIH1cclxuXHJcbiAgY29uc3QgaW5kZXggPSAwO1xyXG5cclxuICBuZXh0KGluZGV4KTtcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGJhY2t3YXJkc0ZvckVhY2goYXJyYXksIG9wZXJhdGlvbiwgZG9uZSwgY29udGV4dCkge1xyXG4gIGNvbnN0IGxlbmd0aCA9IGFycmF5Lmxlbmd0aDsgIC8vL1xyXG5cclxuICBmdW5jdGlvbiBuZXh0KGluZGV4KSB7XHJcbiAgICBpZiAoaW5kZXggPT09IC0xKSB7XHJcbiAgICAgIGRvbmUoKTtcclxuXHJcbiAgICAgIHJldHVybjtcclxuICAgIH1cclxuXHJcbiAgICBjb25zdCBlbGVtZW50ID0gYXJyYXlbaW5kZXhdO1xyXG5cclxuICAgIG9wZXJhdGlvbihlbGVtZW50LCAoKSA9PiB7XHJcbiAgICAgIG5leHQoaW5kZXggLSAxKTtcclxuICAgIH0sIGRvbmUsIGNvbnRleHQsIGluZGV4KTtcclxuICB9XHJcblxyXG4gIGNvbnN0IGluZGV4ID0gbGVuZ3RoIC0gMTtcclxuXHJcbiAgbmV4dChpbmRleCk7XHJcbn1cclxuXHJcbmV4cG9ydCBkZWZhdWx0IHtcclxuICB3aGlsc3QsXHJcbiAgZm9yRWFjaCxcclxuICBzZXF1ZW5jZSxcclxuICBldmVudHVhbGx5LFxyXG4gIHJlcGVhdGVkbHksXHJcbiAgZm9yd2FyZHNGb3JFYWNoLFxyXG4gIGJhY2t3YXJkc0ZvckVhY2hcclxufTtcclxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBTVFJJTkcsIEZVTkNUSU9OIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuaW1wb3J0IHsgR0VUX01FVEhPRCwgUE9TVF9NRVRIT0QgfSBmcm9tIFwiLi4vbWV0aG9kc1wiO1xuaW1wb3J0IHsgQVBQTElDQVRJT05fSlNPTl9DT05URU5UX1RZUEUgfSBmcm9tIFwiLi4vY29udGVudFR5cGVzXCI7XG5pbXBvcnQgeyBBQ0NFUFRfSEVBREVSLCBDT05URU5UX1RZUEVfSEVBREVSIH0gZnJvbSBcIi4uL2hlYWRlcnNcIjtcbmltcG9ydCB7IHVuZGVyd3JpdGUsIHVybEZyb21Ib3N0VVJJQW5kUXVlcnkgfSBmcm9tIFwiLi4vdXRpbGl0aWVzL2h0dHBcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldChob3N0LCB1cmksIHF1ZXJ5LCBoZWFkZXJzLCByZXNwb25zZVR5cGUsIGNhbGxiYWNrKSB7XG4gIGlmICh0eXBlb2YgaGVhZGVycyA9PT0gRlVOQ1RJT04pIHtcbiAgICBjYWxsYmFjayA9IGhlYWRlcnM7IC8vL1xuXG4gICAgcmVzcG9uc2VUeXBlID0gbnVsbDtcblxuICAgIGhlYWRlcnMgPSB7fTtcbiAgfVxuXG4gIGlmICh0eXBlb2YgcmVzcG9uc2VUeXBlID09PSBGVU5DVElPTikge1xuICAgIGNhbGxiYWNrID0gcmVzcG9uc2VUeXBlOyAgLy8vXG5cbiAgICBpZiAodHlwZW9mIGhlYWRlcnMgPT09IFNUUklORykge1xuICAgICAgcmVzcG9uc2VUeXBlID0gaGVhZGVyczsgLy8vXG5cbiAgICAgIGhlYWRlcnMgPSB7fTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmVzcG9uc2VUeXBlID0gbnVsbFxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IG1ldGhvZCA9IEdFVF9NRVRIT0QsXG4gICAgICAgIGFjY2VwdCA9IEFQUExJQ0FUSU9OX0pTT05fQ09OVEVOVF9UWVBFLFxuICAgICAgICBjb250ZW50ID0gbnVsbDtcblxuICB1bmRlcndyaXRlQWNjZXB0SGVhZGVyKGhlYWRlcnMsIGFjY2VwdCk7XG5cbiAgcmVxdWVzdChob3N0LCB1cmksIHF1ZXJ5LCBtZXRob2QsIGNvbnRlbnQsIGhlYWRlcnMsIHJlc3BvbnNlVHlwZSwgY2FsbGJhY2spO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcG9zdChob3N0LCB1cmksIHF1ZXJ5LCBjb250ZW50LCBoZWFkZXJzLCByZXNwb25zZVR5cGUsIGNhbGxiYWNrKSB7XG4gIGlmICh0eXBlb2YgaGVhZGVycyA9PT0gRlVOQ1RJT04pIHtcbiAgICBjYWxsYmFjayA9IGhlYWRlcnM7IC8vL1xuXG4gICAgcmVzcG9uc2VUeXBlID0gbnVsbDtcblxuICAgIGhlYWRlcnMgPSB7fTtcbiAgfVxuXG4gIGlmICh0eXBlb2YgcmVzcG9uc2VUeXBlID09PSBGVU5DVElPTikge1xuICAgIGNhbGxiYWNrID0gcmVzcG9uc2VUeXBlOyAgLy8vXG5cbiAgICBpZiAodHlwZW9mIGhlYWRlcnMgPT09IFNUUklORykge1xuICAgICAgcmVzcG9uc2VUeXBlID0gaGVhZGVyczsgLy8vXG5cbiAgICAgIGhlYWRlcnMgPSB7fTtcbiAgICB9IGVsc2Uge1xuICAgICAgcmVzcG9uc2VUeXBlID0gbnVsbFxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IG1ldGhvZCA9IFBPU1RfTUVUSE9ELFxuICAgICAgICBhY2NlcHQgPSBBUFBMSUNBVElPTl9KU09OX0NPTlRFTlRfVFlQRSxcbiAgICAgICAgY29udGVudFR5cGUgPSBBUFBMSUNBVElPTl9KU09OX0NPTlRFTlRfVFlQRTtcblxuICB1bmRlcndyaXRlQWNjZXB0SGVhZGVyKGhlYWRlcnMsIGFjY2VwdCk7XG5cbiAgdW5kZXJ3cml0ZUNvbnRlbnRUeXBlSGVhZGVyKGhlYWRlcnMsIGNvbnRlbnRUeXBlKTtcblxuICByZXF1ZXN0KGhvc3QsIHVyaSwgcXVlcnksIG1ldGhvZCwgY29udGVudCwgaGVhZGVycywgcmVzcG9uc2VUeXBlLCBjYWxsYmFjayk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZXF1ZXN0KGhvc3QsIHVyaSwgcXVlcnksIG1ldGhvZCwgY29udGVudCwgaGVhZGVycywgcmVzcG9uc2VUeXBlLCBjYWxsYmFjaykge1xuICBjb25zdCB1cmwgPSB1cmxGcm9tSG9zdFVSSUFuZFF1ZXJ5KGhvc3QsIHVyaSwgcXVlcnkpLFxuICAgICAgICBhY2NlcHQgPSBoZWFkZXJzW0FDQ0VQVF9IRUFERVJdIHx8IG51bGwsXG4gICAgICAgIGNvbnRlbnRUeXBlID0gaGVhZGVyc1tDT05URU5UX1RZUEVfSEVBREVSXSB8fCBudWxsLFxuICAgICAgICB4bWxIdHRwUmVxdWVzdCA9IG5ldyBYTUxIdHRwUmVxdWVzdCgpO1xuXG4gIGlmIChjb250ZW50VHlwZSA9PT0gQVBQTElDQVRJT05fSlNPTl9DT05URU5UX1RZUEUpIHtcbiAgICBjb25zdCBqc29uID0gY29udGVudCwgIC8vL1xuICAgICAgICAgIGpzb25TdHJpbmcgPSBKU09OLnN0cmluZ2lmeShqc29uKTtcblxuICAgIGNvbnRlbnQgPSBqc29uU3RyaW5nOyAgLy8vXG4gIH1cblxuICBpZiAocmVzcG9uc2VUeXBlICE9PSBudWxsKSB7XG4gICAgT2JqZWN0LmFzc2lnbih4bWxIdHRwUmVxdWVzdCwge1xuICAgICAgcmVzcG9uc2VUeXBlXG4gICAgfSk7XG4gIH1cblxuICB4bWxIdHRwUmVxdWVzdC5vbnJlYWR5c3RhdGVjaGFuZ2UgPSAoKSA9PiB7XG4gICAgY29uc3QgeyByZWFkeVN0YXRlLCBzdGF0dXMsIHJlc3BvbnNlIH0gPSB4bWxIdHRwUmVxdWVzdCxcbiAgICAgICAgICBzdGF0dXNDb2RlID0gc3RhdHVzO1xuXG4gICAgaWYgKHJlYWR5U3RhdGUgPT0gNCkge1xuICAgICAgbGV0IGNvbnRlbnQgPSByZXNwb25zZTtcblxuICAgICAgaWYgKGFjY2VwdCA9PT0gQVBQTElDQVRJT05fSlNPTl9DT05URU5UX1RZUEUpIHtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICBjb25zdCBqc29uU3RyaW5nID0gY29udGVudCwgIC8vL1xuICAgICAgICAgICAgICAgIGpzb24gPSBKU09OLnBhcnNlKGpzb25TdHJpbmcpO1xuXG4gICAgICAgICAgY29udGVudCA9IGpzb247ICAvLy9cbiAgICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgICAgICBjb250ZW50ID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBjYWxsYmFjayhjb250ZW50LCBzdGF0dXNDb2RlKTtcbiAgICB9XG4gIH07XG5cbiAgeG1sSHR0cFJlcXVlc3Qub3BlbihtZXRob2QsIHVybCk7XG5cbiAgaWYgKGFjY2VwdCAhPT0gbnVsbCkge1xuICAgIHhtbEh0dHBSZXF1ZXN0LnNldFJlcXVlc3RIZWFkZXIoQUNDRVBUX0hFQURFUiwgYWNjZXB0KTtcbiAgfVxuXG4gIGlmIChjb250ZW50VHlwZSAhPT0gbnVsbCkge1xuICAgIHhtbEh0dHBSZXF1ZXN0LnNldFJlcXVlc3RIZWFkZXIoQ09OVEVOVF9UWVBFX0hFQURFUiwgY29udGVudFR5cGUpO1xuICB9XG5cbiAgKGNvbnRlbnQgIT09IG51bGwpID9cbiAgICB4bWxIdHRwUmVxdWVzdC5zZW5kKGNvbnRlbnQpIDpcbiAgICAgIHhtbEh0dHBSZXF1ZXN0LnNlbmQoKTtcbn1cblxuZXhwb3J0IGRlZmF1bHQge1xuICBnZXQsXG4gIHBvc3QsXG4gIHJlcXVlc3Rcbn1cblxuZnVuY3Rpb24gdW5kZXJ3cml0ZUFjY2VwdEhlYWRlcihoZWFkZXJzLCBhY2NlcHQpIHtcbiAgY29uc3QgbmFtZSA9IEFDQ0VQVF9IRUFERVIsICAvLy9cbiAgICAgICAgdmFsdWUgPSBhY2NlcHQ7IC8vL1xuXG4gIHVuZGVyd3JpdGUoaGVhZGVycywgbmFtZSwgdmFsdWUpO1xufVxuXG5mdW5jdGlvbiB1bmRlcndyaXRlQ29udGVudFR5cGVIZWFkZXIoaGVhZGVycywgY29udGVudFRZcGUpIHtcbiAgY29uc3QgbmFtZSA9IENPTlRFTlRfVFlQRV9IRUFERVIsICAvLy9cbiAgICAgICAgdmFsdWUgPSBjb250ZW50VFlwZTsgLy8vXG5cbiAgdW5kZXJ3cml0ZShoZWFkZXJzLCBuYW1lLCB2YWx1ZSk7XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCB7IGRlZmF1bHQgYXMgbGV2ZWxzIH0gZnJvbSBcIi4vbGV2ZWxzXCI7XG5leHBvcnQgeyBkZWZhdWx0IGFzIG1ldGhvZHMgfSBmcm9tIFwiLi9tZXRob2RzXCI7XG5leHBvcnQgeyBkZWZhdWx0IGFzIGhlYWRlcnMgfSBmcm9tIFwiLi9oZWFkZXJzXCI7XG5leHBvcnQgeyBkZWZhdWx0IGFzIGtleUNvZGVzIH0gZnJvbSBcIi4va2V5Q29kZXNcIjtcbmV4cG9ydCB7IGRlZmF1bHQgYXMgZW5jb2RpbmdzIH0gZnJvbSBcIi4vZW5jb2RpbmdzXCI7XG5leHBvcnQgeyBkZWZhdWx0IGFzIGpzb25UeXBlcyB9IGZyb20gXCIuL2pzb25UeXBlc1wiO1xuZXhwb3J0IHsgZGVmYXVsdCBhcyBjaGFyYWN0ZXJzIH0gZnJvbSBcIi4vY2hhcmFjdGVyc1wiO1xuZXhwb3J0IHsgZGVmYXVsdCBhcyBzdGF0dXNDb2RlcyB9IGZyb20gXCIuL3N0YXR1c0NvZGVzXCI7XG5leHBvcnQgeyBkZWZhdWx0IGFzIGNvbnRlbnRUeXBlcyB9IGZyb20gXCIuL2NvbnRlbnRUeXBlc1wiO1xuZXhwb3J0IHsgZGVmYXVsdCBhcyBzdGF0dXNNZXNzYWdlcyB9IGZyb20gXCIuL3N0YXR1c01lc3NhZ2VzXCI7XG5cbmV4cG9ydCB7IGRlZmF1bHQgYXMgcGF0aFV0aWxpdGllcyB9IGZyb20gXCIuL3V0aWxpdGllcy9wYXRoXCI7XG5leHBvcnQgeyBkZWZhdWx0IGFzIGpzb25VdGlsaXRpZXMgfSBmcm9tIFwiLi91dGlsaXRpZXMvanNvblwiO1xuZXhwb3J0IHsgZGVmYXVsdCBhcyBodHRwVXRpbGl0aWVzIH0gZnJvbSBcIi4vdXRpbGl0aWVzL2h0dHBcIjtcbmV4cG9ydCB7IGRlZmF1bHQgYXMgYXJyYXlVdGlsaXRpZXMgfSBmcm9tIFwiLi91dGlsaXRpZXMvYXJyYXlcIjtcbmV4cG9ydCB7IGRlZmF1bHQgYXMgc3RyaW5nVXRpbGl0aWVzIH0gZnJvbSBcIi4vdXRpbGl0aWVzL3N0cmluZ1wiO1xuZXhwb3J0IHsgZGVmYXVsdCBhcyB2ZXJzaW9uVXRpbGl0aWVzIH0gZnJvbSBcIi4vdXRpbGl0aWVzL3ZlcnNpb25cIjtcbmV4cG9ydCB7IGRlZmF1bHQgYXMgYXN5bmNocm9ub3VzVXRpbGl0aWVzIH0gZnJvbSBcIi4vdXRpbGl0aWVzL2FzeW5jaHJvbm91c1wiO1xuXG5leHBvcnQgeyBkZWZhdWx0IGFzIGFqYXhVdGlsaXRpZXMgfSBmcm9tIFwiLi91dGlsaXRpZXMvYWpheFwiO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBhcnJheVV0aWxpdGllcyB9IGZyb20gXCJuZWNlc3NhcnlcIjtcblxuZXhwb3J0IGNvbnN0IHsgZmlyc3QsIHNlY29uZCwgdGhpcmQsIGZvdXJ0aCwgcHVzaCwgc2VwYXJhdGUgfSA9IGFycmF5VXRpbGl0aWVzO1xuXG5leHBvcnQgZnVuY3Rpb24gYWRkKGFycmF5QSwgYXJyYXlCKSB7XG4gIGNvbnN0IGxlbmd0aCA9IGFycmF5Qi5sZW5ndGg7XG5cbiAgZm9yIChsZXQgaW5kZXggPSAwOyBpbmRleCA8IGxlbmd0aDsgaW5kZXgrKykge1xuICAgIGNvbnN0IGVsZW1lbnRCID0gYXJyYXlCW2luZGV4XTtcblxuICAgIGFycmF5QS5wdXNoKGVsZW1lbnRCKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcGVybXV0ZShhcnJheSwgcGxhY2VzKSB7XG4gIGNvbnN0IGxlbmd0aCA9IGFycmF5Lmxlbmd0aCxcbiAgICAgICAgY3V0ID0gbGVuZ3RoIC0gcGxhY2VzLFxuICAgICAgICBsZWFkaW5nRWxlbWVudHMgPSBhcnJheS5zbGljZSgwLCBjdXQpLFxuICAgICAgICB0cmFpbGluZ0VsZW1lbnRzID0gYXJyYXkuc2xpY2UoY3V0KTtcblxuICBhcnJheSA9IFsgLi4udHJhaWxpbmdFbGVtZW50cywgLi4ubGVhZGluZ0VsZW1lbnRzIF07XG5cbiAgcmV0dXJuIGFycmF5O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZmxhdHRlbihhcnJheXMpIHtcbiAgcmV0dXJuIGFycmF5cy5yZWR1Y2UoKGVsZW1lbnRzLCBhcnJheSkgPT4ge1xuICAgIGVsZW1lbnRzID0gZWxlbWVudHMuY29uY2F0KGFycmF5KTtcblxuICAgIHJldHVybiBlbGVtZW50cztcbiAgfSwgW10pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ3VhcmFudGVlKGFycmF5T3JFbGVtZW50KSB7XG4gIGFycmF5T3JFbGVtZW50ID0gYXJyYXlPckVsZW1lbnQgfHwgW107XG5cbiAgcmV0dXJuIEFycmF5LmlzQXJyYXkoYXJyYXlPckVsZW1lbnQpID9cbiAgICAgICAgICAgYXJyYXlPckVsZW1lbnQgOlxuICAgICAgICAgICAgWyBhcnJheU9yRWxlbWVudCBdO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBGVU5DVElPTiB9IGZyb20gXCIuL2NvbnN0YW50c1wiO1xuXG5pbXBvcnQgeyBndWFyYW50ZWUgfSBmcm9tIFwiLi91dGlsaXRpZXMvYXJyYXlcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgRWxlbWVudCB7XG4gIGdldFByb3BlcnRpZXMoKSB7XG4gICAgcmV0dXJuIHRoaXMucHJvcGVydGllcztcbiAgfVxuXG4gIGdldENoaWxkRWxlbWVudHMoKSB7XG4gICAgcmV0dXJuIHRoaXMuY2hpbGRFbGVtZW50cztcbiAgfVxuXG4gIHNldFByb3BlcnRpZXMocHJvcGVydGllcykge1xuICAgIHRoaXMucHJvcGVydGllcyA9IHByb3BlcnRpZXM7XG4gIH1cblxuICBzZXRDaGlsZEVsZW1lbnRzKGNoaWxkRWxlbWVudHMpIHtcbiAgICB0aGlzLmNoaWxkRWxlbWVudHMgPSBjaGlsZEVsZW1lbnRzO1xuICB9XG5cbiAgc3RhdGljIGZyb21Qcm9wZXJ0aWVzKENsYXNzLCBwcm9wZXJ0aWVzLCAuLi5yZW1haW5pbmdBcmd1bWVudHMpIHtcbiAgICBjb25zdCBlbGVtZW50ID0gbmV3IENsYXNzKC4uLnJlbWFpbmluZ0FyZ3VtZW50cyksXG4gICAgICAgICAgY2hpbGRFbGVtZW50cyA9ICh0eXBlb2YgZWxlbWVudC5jaGlsZEVsZW1lbnRzID09PSBGVU5DVElPTikgP1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIGd1YXJhbnRlZShlbGVtZW50LmNoaWxkRWxlbWVudHMocHJvcGVydGllcykpIDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHByb3BlcnRpZXMuY2hpbGRFbGVtZW50cyB8fCBbXTtcblxuICAgIGVsZW1lbnQuc2V0UHJvcGVydGllcyhwcm9wZXJ0aWVzKTtcblxuICAgIGVsZW1lbnQuc2V0Q2hpbGRFbGVtZW50cyhjaGlsZEVsZW1lbnRzKTtcblxuICAgIHJldHVybiBlbGVtZW50O1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBmdW5jdGlvbiB6ZXJvMigpIHtcbiAgcmV0dXJuIChbXG5cbiAgICAwLFxuICAgIDAsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB6ZXJvMygpIHtcbiAgcmV0dXJuIChbXG5cbiAgICAwLFxuICAgIDAsXG4gICAgMCxcblxuICBdKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHplcm80KCkge1xuICByZXR1cm4gKFtcblxuICAgIDAsXG4gICAgMCxcbiAgICAwLFxuICAgIDAsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBsZW5ndGgyKHZlY3Rvcikge1xuICBjb25zdCBbIHgsIHkgXSA9IHZlY3RvcjtcblxuICByZXR1cm4gTWF0aC5zcXJ0KHggKiB4ICsgeSAqIHkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbGVuZ3RoMyh2ZWN0b3IpIHtcbiAgY29uc3QgWyB4LCB5LCB6IF0gPSB2ZWN0b3I7XG5cbiAgcmV0dXJuIE1hdGguc3FydCh4ICogeCArIHkgKiB5ICsgeiAqIHopO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbGVuZ3RoNCh2ZWN0b3IpIHtcbiAgY29uc3QgWyB4LCB5LCB6LCB3IF0gPSB2ZWN0b3I7XG5cbiAgcmV0dXJuIE1hdGguc3FydCh4ICogeCArIHkgKiB5ICsgeiAqIHogKyB3ICogdyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkb3QyKHZlY3RvckEsIHZlY3RvckIpIHtcbiAgY29uc3QgWyBhMCwgYTEgXSA9IHZlY3RvckEsXG4gICAgICAgIFsgYjAsIGIxIF0gPSB2ZWN0b3JCO1xuXG4gIHJldHVybiAoYTAgKiBiMCArIGExICogYjEpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZG90Myh2ZWN0b3JBLCB2ZWN0b3JCKSB7XG4gIGNvbnN0IFsgYTAsIGExLCBhMiBdID0gdmVjdG9yQSxcbiAgICAgICAgWyBiMCwgYjEsIGIyIF0gPSB2ZWN0b3JCO1xuXG4gIHJldHVybiAoYTAgKiBiMCArIGExICogYjEgKyBhMiAqIGIyKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRvdDQodmVjdG9yQSwgdmVjdG9yQikge1xuICBjb25zdCBbIGEwLCBhMSwgYTIsIGEzIF0gPSB2ZWN0b3JBLFxuICAgICAgICBbIGIwLCBiMSwgYjIsIGIzIF0gPSB2ZWN0b3JCO1xuXG4gIHJldHVybiAoYTAgKiBiMCArIGExICogYjEgKyBhMiAqIGIyICsgYTMgKiBiMyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcm9zczModmVjdG9yQSwgdmVjdG9yQikge1xuICBjb25zdCBbIGEwLCBhMSwgYTIgXSA9IHZlY3RvckEsXG4gICAgICAgIFsgYjAsIGIxLCBiMiBdID0gdmVjdG9yQjtcblxuICByZXR1cm4gKFtcblxuICAgIGExICogYjIgLSBhMiAqIGIxLFxuICAgIGEyICogYjAgLSBhMCAqIGIyLFxuICAgIGEwICogYjEgLSBhMSAqIGIwLFxuXG4gIF0pXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBub3JtYWxpc2UyKHZlY3Rvcikge1xuICBjb25zdCBbIHgsIHkgXSA9IHZlY3RvcixcblxuICAgICAgICBsZW5ndGggPSBNYXRoLnNxcnQoeCAqIHggKyB5ICogeSk7XG5cbiAgcmV0dXJuIChbXG5cbiAgICB4IC8gbGVuZ3RoLFxuICAgIHkgLyBsZW5ndGgsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBub3JtYWxpc2UzKHZlY3Rvcikge1xuICBjb25zdCBbIHgsIHksIHogXSA9IHZlY3RvcixcblxuICAgICAgICBsZW5ndGggPSBNYXRoLnNxcnQoeCAqIHggKyB5ICogeSArIHogKiB6KTtcblxuICByZXR1cm4gKFtcblxuICAgIHggLyBsZW5ndGgsXG4gICAgeSAvIGxlbmd0aCxcbiAgICB6IC8gbGVuZ3RoLFxuXG4gIF0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbm9ybWFsaXNlNCh2ZWN0b3IpIHtcbiAgY29uc3QgWyB4LCB5LCB6LCB3IF0gPSB2ZWN0b3IsXG5cbiAgICAgICAgbGVuZ3RoID0gTWF0aC5zcXJ0KHggKiB4ICsgeSAqIHkgKyB6ICogeiArIHcgKiB3KTtcblxuICByZXR1cm4gKFtcblxuICAgIHggLyBsZW5ndGgsXG4gICAgeSAvIGxlbmd0aCxcbiAgICB6IC8gbGVuZ3RoLFxuICAgIHcgLyBsZW5ndGgsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWZsZWN0Mih2ZWN0b3IpIHtcbiAgY29uc3QgWyB4LCB5IF0gPSB2ZWN0b3I7XG5cbiAgcmV0dXJuIChbXG5cbiAgICAteCxcbiAgICAteSxcblxuICBdKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlZmxlY3QzKHZlY3Rvcikge1xuICBjb25zdCBbIHgsIHksIHogXSA9IHZlY3RvcjtcblxuICByZXR1cm4gKFtcblxuICAgIC14LFxuICAgIC15LFxuICAgIC16LFxuXG4gIF0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVmbGVjdDQodmVjdG9yKSB7XG4gIGNvbnN0IFsgeCwgeSwgeiwgdyBdID0gdmVjdG9yO1xuXG4gIHJldHVybiAoW1xuXG4gICAgLXgsXG4gICAgLXksXG4gICAgLXosXG4gICAgLXcsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0cnVuY2F0ZTQodmVjdG9yKSB7XG4gIGNvbnN0IFsgeCwgeSwgeiBdID0gdmVjdG9yO1xuXG4gIHJldHVybiAoW1xuXG4gICAgeCxcbiAgICB5LFxuICAgIHosXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGQyKHZlY3RvckEsIHZlY3RvckIpIHtcbiAgY29uc3QgWyBhMCwgYTEgXSA9IHZlY3RvckEsXG4gICAgICAgIFsgYjAsIGIxIF0gPSB2ZWN0b3JCO1xuXG4gIHJldHVybiAoW1xuXG4gICAgYTAgKyBiMCxcbiAgICBhMSArIGIxLFxuXG4gIF0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWRkMyh2ZWN0b3JBLCB2ZWN0b3JCKSB7XG4gIGNvbnN0IFsgYTAsIGExLCBhMiBdID0gdmVjdG9yQSxcbiAgICAgICAgWyBiMCwgYjEsIGIyIF0gPSB2ZWN0b3JCO1xuXG4gIHJldHVybiAoW1xuXG4gICAgYTAgKyBiMCxcbiAgICBhMSArIGIxLFxuICAgIGEyICsgYjIsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGQ0KHZlY3RvckEsIHZlY3RvckIpIHtcbiAgY29uc3QgWyBhMCwgYTEsIGEyLCBhMyBdID0gdmVjdG9yQSxcbiAgICAgICAgWyBiMCwgYjEsIGIyLCBiMyBdID0gdmVjdG9yQjtcblxuICByZXR1cm4gKFtcblxuICAgIGEwICsgYjAsXG4gICAgYTEgKyBiMSxcbiAgICBhMiArIGIyLFxuICAgIGEzICsgYjMsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzdWJ0cmFjdDIodmVjdG9yQSwgdmVjdG9yQikge1xuICBjb25zdCBbIGEwLCBhMSBdID0gdmVjdG9yQSxcbiAgICAgICAgWyBiMCwgYjEgXSA9IHZlY3RvckI7XG5cbiAgcmV0dXJuIChbXG5cbiAgICBhMCAtIGIwLFxuICAgIGExIC0gYjEsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzdWJ0cmFjdDModmVjdG9yQSwgdmVjdG9yQikge1xuICBjb25zdCBbIGEwLCBhMSwgYTIgXSA9IHZlY3RvckEsXG4gICAgICAgIFsgYjAsIGIxLCBiMiBdID0gdmVjdG9yQjtcblxuICByZXR1cm4gKFtcblxuICAgIGEwIC0gYjAsXG4gICAgYTEgLSBiMSxcbiAgICBhMiAtIGIyLFxuXG4gIF0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc3VidHJhY3Q0KHZlY3RvckEsIHZlY3RvckIpIHtcbiAgY29uc3QgWyBhMCwgYTEsIGEyLCBhMyBdID0gdmVjdG9yQSxcbiAgICAgICAgWyBiMCwgYjEsIGIyLCBiMyBdID0gdmVjdG9yQjtcblxuICByZXR1cm4gKFtcblxuICAgIGEwIC0gYjAsXG4gICAgYTEgLSBiMSxcbiAgICBhMiAtIGIyLFxuICAgIGEzIC0gYjMsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtdWx0aXBseTIodmVjdG9yQSwgdmVjdG9yQikge1xuICBjb25zdCBbIHgwLCB5MCBdID0gdmVjdG9yQSxcbiAgICAgICAgWyB4MSwgeTEgXSA9IHZlY3RvckI7XG5cbiAgcmV0dXJuIChbXG5cbiAgICB4MCAqIHgxLFxuICAgIHkwICogeTEsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtdWx0aXBseTModmVjdG9yQSwgdmVjdG9yQikge1xuICBjb25zdCBbIHgwLCB5MCwgejAgXSA9IHZlY3RvckEsXG4gICAgICAgIFsgeDEsIHkxLCB6MSBdID0gdmVjdG9yQjtcblxuICByZXR1cm4gKFtcblxuICAgIHgwICogeDEsXG4gICAgeTAgKiB5MSxcbiAgICB6MCAqIHoxLFxuXG4gIF0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbXVsdGlwbHk0KHZlY3RvckEsIHZlY3RvckIpIHtcbiAgY29uc3QgWyB4MCwgeTAsIHowLCB3MCBdID0gdmVjdG9yQSxcbiAgICAgICAgWyB4MSwgeTEsIHoxLCB3MSBdID0gdmVjdG9yQjtcblxuICByZXR1cm4gKFtcblxuICAgIHgwICogeDEsXG4gICAgeTAgKiB5MSxcbiAgICB6MCAqIHoxLFxuICAgIHcwICogdzEsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkaXZpZGUyKHZlY3RvciwgZGl2aXNvcikge1xuICBjb25zdCBbIHgsIHkgXSA9IHZlY3RvcjtcblxuICByZXR1cm4gKFtcblxuICAgIHggLyBkaXZpc29yLFxuICAgIHkgLyBkaXZpc29yLFxuXG4gIF0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZGl2aWRlMyh2ZWN0b3IsIGRpdmlzb3IpIHtcbiAgY29uc3QgWyB4LCB5LCB6IF0gPSB2ZWN0b3I7XG5cbiAgcmV0dXJuIChbXG5cbiAgICB4IC8gZGl2aXNvcixcbiAgICB5IC8gZGl2aXNvcixcbiAgICB6IC8gZGl2aXNvcixcblxuICBdKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRpdmlkZTQodmVjdG9yLCBkaXZpc29yKSB7XG4gIGNvbnN0IFsgeCwgeSwgeiwgdyBdID0gdmVjdG9yO1xuXG4gIHJldHVybiAoW1xuXG4gICAgeCAvIGRpdmlzb3IsXG4gICAgeSAvIGRpdmlzb3IsXG4gICAgeiAvIGRpdmlzb3IsXG4gICAgdyAvIGRpdmlzb3IsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzY2FsZTIodmVjdG9yLCBzY2FsYXIpIHtcbiAgY29uc3QgWyB4LCB5IF0gPSB2ZWN0b3I7XG5cbiAgcmV0dXJuIChbXG5cbiAgICB4ICogc2NhbGFyLFxuICAgIHkgKiBzY2FsYXIsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzY2FsZTModmVjdG9yLCBzY2FsYXIpIHtcbiAgY29uc3QgWyB4LCB5LCB6IF0gPSB2ZWN0b3I7XG5cbiAgcmV0dXJuIChbXG5cbiAgICB4ICogc2NhbGFyLFxuICAgIHkgKiBzY2FsYXIsXG4gICAgeiAqIHNjYWxhcixcblxuICBdKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNjYWxlNCh2ZWN0b3IsIHNjYWxhcikge1xuICBjb25zdCBbIHgsIHksIHosIHcgXSA9IHZlY3RvcjtcblxuICByZXR1cm4gKFtcblxuICAgIHggKiBzY2FsYXIsXG4gICAgeSAqIHNjYWxhcixcbiAgICB6ICogc2NhbGFyLFxuICAgIHcgKiBzY2FsYXIsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0cmFuc2Zvcm0yKHZlY3RvciwgbWF0cml4KSB7XG4gIGNvbnN0IFsgeCwgeSBdID0gdmVjdG9yLFxuXG4gICAgICAgIFsgbTAsIG0xLCBtMiwgbTMgXSA9IG1hdHJpeDtcblxuICByZXR1cm4gKFtcblxuICAgIG0wICogeCArIG0yICogeSxcbiAgICBtMSAqIHggKyBtMyAqIHksXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0cmFuc2Zvcm0zKHZlY3RvciwgbWF0cml4KSB7XG4gIGNvbnN0IFsgeCwgeSwgeiBdID0gdmVjdG9yLFxuXG4gICAgICAgIFsgbTAsIG0xLCBtMiwgbTMsIG00LCBtNSwgbTYsIG03LCBtOCBdID0gbWF0cml4O1xuXG4gIHJldHVybiAoW1xuXG4gICAgbTAgKiB4ICsgbTMgKiB5ICsgbTYgKiB6LFxuICAgIG0xICogeCArIG00ICogeSArIG03ICogeixcbiAgICBtMiAqIHggKyBtNSAqIHkgKyBtOCAqIHosXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0cmFuc2Zvcm00KHZlY3RvciwgbWF0cml4KSB7XG4gIGNvbnN0IFsgeCwgeSwgeiwgdyBdID0gdmVjdG9yLFxuXG4gICAgICAgIFsgbTAsIG0xLCBtMiwgbTMsIG00LCBtNSwgbTYsIG03LCBtOCwgbTksIG0xMCwgbTExLCBtMTIsIG0xMywgbTE0LCBtMTUgXSA9IG1hdHJpeDtcblxuXG4gIHJldHVybiAoW1xuXG4gICAgbTAgKiB4ICsgbTQgKiB5ICsgbTggKiB6ICsgbTEyICogdyxcbiAgICBtMSAqIHggKyBtNSAqIHkgKyBtOSAqIHogKyBtMTMgKiB3LFxuICAgIG0yICogeCArIG02ICogeSArIG0xMCAqIHogKyBtMTQgKiB3LFxuICAgIG0zICogeCArIG03ICogeSArIG0xMSAqIHogKyBtMTUgKiB3LFxuXG4gIF0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc3VtMiguLi52ZWN0b3JzKSB7XG4gIGNvbnN0IHplcm8gPSB6ZXJvMigpLFxuICAgICAgICBzdW0gPSB2ZWN0b3JzLnJlZHVjZSgoc3VtLCB2ZWN0b3IpID0+IHtcbiAgICAgICAgICBzdW0gPSBhZGQyKHN1bSwgdmVjdG9yKTtcblxuICAgICAgICAgIHJldHVybiBzdW07XG4gICAgICAgIH0sIHplcm8pO1xuXG4gIHJldHVybiBzdW07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzdW0zKC4uLnZlY3RvcnMpIHtcbiAgY29uc3QgemVybyA9IHplcm8zKCksXG4gICAgICAgIHN1bSA9IHZlY3RvcnMucmVkdWNlKChzdW0sIHZlY3RvcikgPT4ge1xuICAgICAgICAgIHN1bSA9IGFkZDMoc3VtLCB2ZWN0b3IpO1xuXG4gICAgICAgICAgcmV0dXJuIHN1bTtcbiAgICAgICAgfSwgemVybyk7XG5cbiAgcmV0dXJuIHN1bTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHN1bTQoLi4udmVjdG9ycykge1xuICBjb25zdCB6ZXJvID0gemVybzQoKSxcbiAgICAgICAgc3VtID0gdmVjdG9ycy5yZWR1Y2UoKHN1bSwgdmVjdG9yKSA9PiB7XG4gICAgICAgICAgc3VtID0gYWRkNChzdW0sIHZlY3Rvcik7XG5cbiAgICAgICAgICByZXR1cm4gc3VtO1xuICAgICAgICB9LCB6ZXJvKTtcblxuICByZXR1cm4gc3VtO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbWVhbjIoLi4udmVjdG9ycykge1xuICBjb25zdCBsZW5ndGggPSB2ZWN0b3JzLmxlbmd0aCxcbiAgICAgICAgc3VtID0gc3VtMiguLi52ZWN0b3JzKSxcbiAgICAgICAgbWVhbiA9IGRpdmlkZTIoc3VtLCBsZW5ndGgpO1xuXG4gIHJldHVybiBtZWFuO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbWVhbjMoLi4udmVjdG9ycykge1xuICBjb25zdCBsZW5ndGggPSB2ZWN0b3JzLmxlbmd0aCxcbiAgICAgICAgc3VtID0gc3VtMyguLi52ZWN0b3JzKSxcbiAgICAgICAgbWVhbiA9IGRpdmlkZTMoc3VtLCBsZW5ndGgpO1xuXG4gIHJldHVybiBtZWFuO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbWVhbjQoLi4udmVjdG9ycykge1xuICBjb25zdCBsZW5ndGggPSB2ZWN0b3JzLmxlbmd0aCxcbiAgICAgICAgc3VtID0gc3VtNCguLi52ZWN0b3JzKSxcbiAgICAgICAgbWVhbiA9IGRpdmlkZTQoc3VtLCBsZW5ndGgpO1xuXG4gIHJldHVybiBtZWFuO1xufVxuXG5leHBvcnQgZGVmYXVsdCB7XG4gIHplcm8yLFxuICB6ZXJvMyxcbiAgemVybzQsXG4gIGxlbmd0aDIsXG4gIGxlbmd0aDMsXG4gIGxlbmd0aDQsXG4gIGRvdDIsXG4gIGRvdDMsXG4gIGRvdDQsXG4gIGNyb3NzMyxcbiAgbm9ybWFsaXNlMixcbiAgbm9ybWFsaXNlMyxcbiAgbm9ybWFsaXNlNCxcbiAgcmVmbGVjdDIsXG4gIHJlZmxlY3QzLFxuICByZWZsZWN0NCxcbiAgdHJ1bmNhdGU0LFxuICBhZGQyLFxuICBhZGQzLFxuICBhZGQ0LFxuICBzdWJ0cmFjdDIsXG4gIHN1YnRyYWN0MyxcbiAgc3VidHJhY3Q0LFxuICBtdWx0aXBseTIsXG4gIG11bHRpcGx5MyxcbiAgbXVsdGlwbHk0LFxuICBkaXZpZGUyLFxuICBkaXZpZGUzLFxuICBkaXZpZGU0LFxuICBzY2FsZTIsXG4gIHNjYWxlMyxcbiAgc2NhbGU0LFxuICB0cmFuc2Zvcm0yLFxuICB0cmFuc2Zvcm0zLFxuICB0cmFuc2Zvcm00LFxuICBzdW0yLFxuICBzdW0zLFxuICBzdW00LFxuICBtZWFuMixcbiAgbWVhbjMsXG4gIG1lYW40XG59O1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBzdWJ0cmFjdDMgfSBmcm9tIFwiLi4vbWF0aHMvdmVjdG9yXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEVkZ2Uge1xuICBjb25zdHJ1Y3Rvcihwb3NpdGlvbiwgZXh0ZW50KSB7XG4gICAgdGhpcy5wb3NpdGlvbiA9IHBvc2l0aW9uO1xuICAgIHRoaXMuZXh0ZW50ID0gZXh0ZW50O1xuICB9XG5cbiAgZ2V0UG9zaXRpb24oKSB7XG4gICAgcmV0dXJuIHRoaXMucG9zaXRpb247XG4gIH1cblxuICBnZXRFeHRlbnQoKSB7XG4gICAgcmV0dXJuIHRoaXMuZXh0ZW50O1xuICB9XG5cbiAgY2xvbmUoKSB7XG4gICAgY29uc3QgcG9zaXRpb24gPSB0aGlzLnBvc2l0aW9uLnNsaWNlKCksXG4gICAgICAgICAgZXh0ZW50ID0gdGhpcy5leHRlbnQuc2xpY2UoKSxcbiAgICAgICAgICBlZGdlID0gbmV3IEVkZ2UocG9zaXRpb24sIGV4dGVudCk7XG5cbiAgICByZXR1cm4gZWRnZTtcbiAgfVxuXG4gIHN0YXRpYyBmcm9tU3RhcnRWZXJ0ZXhBbmRFbmRWZXJ0ZXgoQ2xhc3MsIHN0YXJ0VmVydGV4LCBlbmRWZXJ0ZXgpIHtcbiAgICBpZiAoZW5kVmVydGV4ID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGVuZFZlcnRleCA9IHN0YXJ0VmVydGV4OyAgLy8vXG4gICAgICBzdGFydFZlcnRleCA9IENsYXNzOyAgLy8vXG4gICAgICBDbGFzcyA9IEVkZ2U7IC8vL1xuICAgIH1cbiAgICBcbiAgICBjb25zdCBzdGFydFBvc2l0aW9uID0gc3RhcnRWZXJ0ZXguZ2V0UG9zaXRpb24oKSxcbiAgICAgICAgICBlbmRQb3NpdGlvbiA9IGVuZFZlcnRleC5nZXRQb3NpdGlvbigpLFxuICAgICAgICAgIHBvc2l0aW9uID0gc3RhcnRQb3NpdGlvbi5zbGljZSgpLCAvLy9cbiAgICAgICAgICBleHRlbnQgPSBzdWJ0cmFjdDMoZW5kUG9zaXRpb24sIHN0YXJ0UG9zaXRpb24pLFxuICAgICAgICAgIGVkZ2UgPSBuZXcgQ2xhc3MocG9zaXRpb24sIGV4dGVudCk7XG5cbiAgICByZXR1cm4gZWRnZTtcbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBhZGQzLCBzY2FsZTMgfSBmcm9tIFwiLi4vbWF0aHMvdmVjdG9yXCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBjYWxjdWxhdGVNaWRQb2ludFBvc2l0aW9uKHZlcnRpY2VzKSB7XG4gIGNvbnN0IG1pZFBvaW50UG9zaXRpb24gPSB2ZXJ0aWNlcy5yZWR1Y2UoKG1pZFBvaW50UG9zaXRpb24sIHZlcnRleCkgPT4ge1xuICAgIGNvbnN0IHZlcnRleFBvc2l0aW9uID0gdmVydGV4LmdldFBvc2l0aW9uKCksXG4gICAgICAgICAgc2NhbGVkVmVydGV4UG9zaXRpb24gPSBzY2FsZTModmVydGV4UG9zaXRpb24sIDEvMyk7XG5cbiAgICBtaWRQb2ludFBvc2l0aW9uID0gYWRkMyhtaWRQb2ludFBvc2l0aW9uLCBzY2FsZWRWZXJ0ZXhQb3NpdGlvbik7XG5cbiAgICByZXR1cm4gbWlkUG9pbnRQb3NpdGlvbjtcbiAgfSwgWyAwLCAwLCAwIF0pO1xuXG4gIHJldHVybiBtaWRQb2ludFBvc2l0aW9uO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcHJvamVjdE1pZFBvaW50UG9zaXRpb25PbnRvWFlQbGFuZShtaWRQb2ludFBvc2l0aW9uKSB7XG4gIG1pZFBvaW50UG9zaXRpb24gPSBbIC4uLm1pZFBvaW50UG9zaXRpb24uc2xpY2UoMCwgMiksIDAgXTsgIC8vL1xuXG4gIHJldHVybiBtaWRQb2ludFBvc2l0aW9uO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNNaWRQb2ludFBvc2l0aW9uVG9PbmVTaWRlT2ZNYXNraW5nRWRnZXMobWlkUG9pbnRQb3NpdGlvbiwgbWFza2luZ0VkZ2VzKSB7XG4gIGNvbnN0IG1pZFBvaW50UG9zaXRpb25Ub1RoZUxlZnRPZk1hc2tpbmdFZGdlcyA9IGlzTWlkUG9pbnRQb3NpdGlvblRvVGhlTGVmdE9mTWFza2luZ0VkZ2VzKG1pZFBvaW50UG9zaXRpb24sIG1hc2tpbmdFZGdlcyksXG4gICAgICAgIG1pZFBvaW50UG9zaXRpb25Ub1RoZVJpZ2h0T2ZNYXNraW5nRWRnZXMgPSBpc01pZFBvaW50UG9zaXRpb25Ub1RoZVJpZ2h0T2ZNYXNraW5nRWRnZXMobWlkUG9pbnRQb3NpdGlvbiwgbWFza2luZ0VkZ2VzKSxcbiAgICAgICAgbWlkUG9pbnRQb3NpdGlvblRvT25lU2lkZU9mTWFza2luZ0VkZ2VzID0gbWlkUG9pbnRQb3NpdGlvblRvVGhlTGVmdE9mTWFza2luZ0VkZ2VzIHx8IG1pZFBvaW50UG9zaXRpb25Ub1RoZVJpZ2h0T2ZNYXNraW5nRWRnZXM7IC8vL1xuXG4gIHJldHVybiBtaWRQb2ludFBvc2l0aW9uVG9PbmVTaWRlT2ZNYXNraW5nRWRnZXM7XG59XG5cbmZ1bmN0aW9uIGlzTWlkUG9pbnRQb3NpdGlvblRvVGhlTGVmdE9mTWFza2luZ0VkZ2VzKG1pZFBvaW50UG9zaXRpb24sIG1hc2tpbmdFZGdlcykge1xuICBjb25zdCBtaWRQb2ludFBvc2l0aW9uVG9UaGVMZWZ0T2ZNYXNraW5nRWRnZXMgPSBtYXNraW5nRWRnZXMucmVkdWNlKChtaWRQb2ludFBvc2l0aW9uVG9UaGVMZWZ0T2ZNYXNraW5nRWRnZXMsIG1hc2tpbmdFZGdlKSA9PiB7XG4gICAgaWYgKG1pZFBvaW50UG9zaXRpb25Ub1RoZUxlZnRPZk1hc2tpbmdFZGdlcykge1xuICAgICAgY29uc3QgbWlkUG9pbnRQb3NpdGlvblRvVGhlTGVmdE9mTWFza2luZ0VkZ2UgPSBtYXNraW5nRWRnZS5pc01pZFBvaW50UG9zaXRpb25Ub1RoZUxlZnQobWlkUG9pbnRQb3NpdGlvbik7XG5cbiAgICAgIG1pZFBvaW50UG9zaXRpb25Ub1RoZUxlZnRPZk1hc2tpbmdFZGdlcyA9IG1pZFBvaW50UG9zaXRpb25Ub1RoZUxlZnRPZk1hc2tpbmdFZGdlO1xuICAgIH1cblxuICAgIHJldHVybiBtaWRQb2ludFBvc2l0aW9uVG9UaGVMZWZ0T2ZNYXNraW5nRWRnZXM7XG4gIH0sIHRydWUpO1xuXG4gIHJldHVybiBtaWRQb2ludFBvc2l0aW9uVG9UaGVMZWZ0T2ZNYXNraW5nRWRnZXM7XG59XG5cbmZ1bmN0aW9uIGlzTWlkUG9pbnRQb3NpdGlvblRvVGhlUmlnaHRPZk1hc2tpbmdFZGdlcyhtaWRQb2ludFBvc2l0aW9uLCBtYXNraW5nRWRnZXMpIHtcbiAgY29uc3QgbWlkUG9pbnRQb3NpdGlvblRvVGhlUmlnaHRPZk1hc2tpbmdFZGdlcyA9IG1hc2tpbmdFZGdlcy5yZWR1Y2UoKG1pZFBvaW50UG9zaXRpb25Ub1RoZVJpZ2h0T2ZNYXNraW5nRWRnZXMsIG1hc2tpbmdFZGdlKSA9PiB7XG4gICAgaWYgKG1pZFBvaW50UG9zaXRpb25Ub1RoZVJpZ2h0T2ZNYXNraW5nRWRnZXMpIHtcbiAgICAgIGNvbnN0IG1pZFBvaW50UG9zaXRpb25Ub1RoZVJpZ2h0T2ZNYXNraW5nRWRnZSA9IG1hc2tpbmdFZGdlLmlzTWlkUG9pbnRQb3NpdGlvblRvVGhlUmlnaHQobWlkUG9pbnRQb3NpdGlvbik7XG5cbiAgICAgIG1pZFBvaW50UG9zaXRpb25Ub1RoZVJpZ2h0T2ZNYXNraW5nRWRnZXMgPSBtaWRQb2ludFBvc2l0aW9uVG9UaGVSaWdodE9mTWFza2luZ0VkZ2U7XG4gICAgfVxuXG4gICAgcmV0dXJuIG1pZFBvaW50UG9zaXRpb25Ub1RoZVJpZ2h0T2ZNYXNraW5nRWRnZXM7XG4gIH0sIHRydWUpO1xuXG4gIHJldHVybiBtaWRQb2ludFBvc2l0aW9uVG9UaGVSaWdodE9mTWFza2luZ0VkZ2VzO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgRWRnZSBmcm9tIFwiLi4vZWRnZVwiO1xuXG5pbXBvcnQgeyB0aGlyZCB9IGZyb20gXCIuLi8uLi91dGlsaXRpZXMvYXJyYXlcIjtcbmltcG9ydCB7IHN1YnRyYWN0MywgY3Jvc3MzIH0gZnJvbSBcIi4uLy4uL21hdGhzL3ZlY3RvclwiO1xuaW1wb3J0IHsgcHJvamVjdE1pZFBvaW50UG9zaXRpb25PbnRvWFlQbGFuZSB9IGZyb20gXCIuLi8uLi91dGlsaXRpZXMvbWlkUG9pbnRcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTWFza2luZ0VkZ2UgZXh0ZW5kcyBFZGdlIHtcbiAgaXNNaWRQb2ludFBvc2l0aW9uVG9UaGVMZWZ0KG1pZFBvaW50UG9zaXRpb24pIHtcbiAgICBtaWRQb2ludFBvc2l0aW9uID0gcHJvamVjdE1pZFBvaW50UG9zaXRpb25PbnRvWFlQbGFuZShtaWRQb2ludFBvc2l0aW9uKTsgIC8vL1xuXG4gICAgY29uc3QgZXh0ZW50ID0gdGhpcy5nZXRFeHRlbnQoKSxcbiAgICAgICAgICBwb3NpdGlvbiA9IHRoaXMuZ2V0UG9zaXRpb24oKSxcbiAgICAgICAgICBtaWRQb2ludFJlbGF0aXZlUG9zaXRpb24gPSBzdWJ0cmFjdDMobWlkUG9pbnRQb3NpdGlvbiwgcG9zaXRpb24pLFxuICAgICAgICAgIGNyb3NzUHJvZHVjdENvbXBvbmVudHMgPSBjcm9zczMoZXh0ZW50LCBtaWRQb2ludFJlbGF0aXZlUG9zaXRpb24pLCAvLy9cbiAgICAgICAgICB0aGlyZENyb3NzUHJvZHVjdENvbXBvbmVudCA9IHRoaXJkKGNyb3NzUHJvZHVjdENvbXBvbmVudHMpLFxuICAgICAgICAgIG1pZFBvaW50UG9zaXRpb25Ub1RoZUxlZnQgPSAodGhpcmRDcm9zc1Byb2R1Y3RDb21wb25lbnQgPiAwKTtcblxuICAgIHJldHVybiBtaWRQb2ludFBvc2l0aW9uVG9UaGVMZWZ0O1xuICB9XG4gIFxuICBpc01pZFBvaW50UG9zaXRpb25Ub1RoZVJpZ2h0KG1pZFBvaW50UG9zaXRpb24pIHtcbiAgICBjb25zdCBtaWRQb2ludFBvc2l0aW9uVG9UaGVMZWZ0ID0gdGhpcy5pc01pZFBvaW50UG9zaXRpb25Ub1RoZUxlZnQobWlkUG9pbnRQb3NpdGlvbiksXG4gICAgICAgICAgbWlkUG9pbnRQb3NpdGlvblRvVGhlUmlnaHQgPSAhbWlkUG9pbnRQb3NpdGlvblRvVGhlTGVmdDtcbiAgICBcbiAgICByZXR1cm4gbWlkUG9pbnRQb3NpdGlvblRvVGhlUmlnaHQ7XG4gIH1cbiAgXG4gIHN0YXRpYyBmcm9tU3RhcnRWZXJ0ZXhBbmRFbmRWZXJ0ZXgoc3RhcnRWZXJ0ZXgsIGVuZFZlcnRleCkgeyByZXR1cm4gRWRnZS5mcm9tU3RhcnRWZXJ0ZXhBbmRFbmRWZXJ0ZXgoTWFza2luZ0VkZ2UsIHN0YXJ0VmVydGV4LCBlbmRWZXJ0ZXgpOyB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IHplcm8yLCB6ZXJvMyB9IGZyb20gXCIuL21hdGhzL3ZlY3RvclwiO1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9ERVBUSCA9IDEuMDtcbmV4cG9ydCBjb25zdCBERUZBVUxUX1pfRkFSID0gMTAwMDtcbmV4cG9ydCBjb25zdCBERUZBVUxUX1pfTkVBUiA9IDE7XG5leHBvcnQgY29uc3QgREVGQVVMVF9QRVJTSVNUID0gZmFsc2U7XG5leHBvcnQgY29uc3QgREVGQVVMVF9GSUVMRF9PRl9WSUVXID0gNDU7XG5leHBvcnQgY29uc3QgREVGQVVMVF9JTklUSUFMX0FOR0xFUyA9IHplcm8yKCk7XG5leHBvcnQgY29uc3QgREVGQVVMVF9JTklUSUFMX09GRlNFVFMgPSB6ZXJvMygpO1xuZXhwb3J0IGNvbnN0IERFRkFVTFRfTUFSR0lOX09GX0VSUk9SID0gMC4wMDAwMDAxO1xuZXhwb3J0IGNvbnN0IERFRkFVTFRfSU5JVElBTF9ESVNUQU5DRSA9IDU7XG5leHBvcnQgY29uc3QgREVGQVVMVF9JTklUSUFMX1BPU0lUSU9OID0gWyAwLCAwLCA1IF07XG5leHBvcnQgY29uc3QgREVGQVVMVF9NT1VTRV9TRU5TSVRJVklUWSA9IDE7XG5leHBvcnQgY29uc3QgREVGQVVMVF9CQUNLR1JPVU5EX0NPTE9VUiA9IFsgMCwgMCwgMCBdO1xuZXhwb3J0IGNvbnN0IERFRkFVTFRfTU9VU0VfV0hFRUxfU0VOU0lUSVZJVFkgPSAxO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBERUZBVUxUX01BUkdJTl9PRl9FUlJPUiB9IGZyb20gXCIuLi9kZWZhdWx0c1wiO1xuXG5leHBvcnQgZnVuY3Rpb24gaXNBcHByb3hpbWF0ZWx5RXF1YWxUb09uZSh2YWx1ZSwgbWFyZ2luT2ZFcnJvciA9IERFRkFVTFRfTUFSR0lOX09GX0VSUk9SKSB7IHJldHVybiBpc0FwcHJveGltYXRlbHlFcXVhbFRvKHZhbHVlLCAxLCBtYXJnaW5PZkVycm9yKTsgfVxuXG5leHBvcnQgZnVuY3Rpb24gaXNBcHByb3hpbWF0ZWx5RXF1YWxUb1plcm8odmFsdWUsIG1hcmdpbk9mRXJyb3IgPSBERUZBVUxUX01BUkdJTl9PRl9FUlJPUikgeyByZXR1cm4gaXNBcHByb3hpbWF0ZWx5RXF1YWxUbyh2YWx1ZSwgMCwgbWFyZ2luT2ZFcnJvcik7IH1cblxuZnVuY3Rpb24gaXNBcHByb3hpbWF0ZWx5RXF1YWxUbyh2YWx1ZUEsIHZhbHVlQiwgbWFyZ2luT2ZFcnJvciA9IERFRkFVTFRfTUFSR0lOX09GX0VSUk9SKSB7XG4gIGNvbnN0IGRpZmZlcmVuY2UgPSB2YWx1ZUEgLSB2YWx1ZUIsXG4gICAgICAgIGFic29sdXRlRGlmZmVyZW5jZSA9IE1hdGguYWJzKGRpZmZlcmVuY2UpLFxuICAgICAgICBhcHByb3hpbWF0ZWx5RXF1YWwgPSAoYWJzb2x1dGVEaWZmZXJlbmNlIDwgbWFyZ2luT2ZFcnJvcik7XG5cbiAgcmV0dXJuIGFwcHJveGltYXRlbHlFcXVhbDtcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIGNhbGN1bGF0ZUhhbGZBbmdsZVNpbmUoYW5nbGVDb3NpbmUpIHsgcmV0dXJuIE1hdGguc3FydCgoMSAtIGFuZ2xlQ29zaW5lKSAvIDIpOyB9XG5cbmV4cG9ydCBmdW5jdGlvbiBjYWxjdWxhdGVIYWxmQW5nbGVDb3NpbmUoYW5nbGVDb3NpbmUpIHsgcmV0dXJuIE1hdGguc3FydCgoMSArIGFuZ2xlQ29zaW5lKSAvIDIpOyB9XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IGRvdDMsIGNyb3NzMywgbm9ybWFsaXNlMyB9IGZyb20gXCIuLi9tYXRocy92ZWN0b3JcIjtcbmltcG9ydCB7IGlzQXBwcm94aW1hdGVseUVxdWFsVG9PbmUgfSBmcm9tIFwiLi4vdXRpbGl0aWVzL2FwcHJveGltYXRlXCI7XG5pbXBvcnQgeyBmaXJzdCwgc2Vjb25kLCB0aGlyZCwgZm91cnRoIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9hcnJheVwiO1xuaW1wb3J0IHsgY2FsY3VsYXRlSGFsZkFuZ2xlQ29zaW5lLCBjYWxjdWxhdGVIYWxmQW5nbGVTaW5lIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9hbmdsZVwiO1xuXG5leHBvcnQgZnVuY3Rpb24gcm90YXRlSW1hZ2luYXJ5UXVhdGVybmlvbihpbWFnaW5hcnlRdWF0ZXJuaW9uLCByb3RhdGlvblF1YXRlcm5pb24sIGludmVyc2VSb3RhdGlvblF1YXRlcm5pb24pIHsgcmV0dXJuIGhhbWlsdG9uUHJvZHVjdChoYW1pbHRvblByb2R1Y3Qocm90YXRpb25RdWF0ZXJuaW9uLCBpbWFnaW5hcnlRdWF0ZXJuaW9uKSwgaW52ZXJzZVJvdGF0aW9uUXVhdGVybmlvbik7IH1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbGN1bGF0ZUludmVyc2VSb3RhdGlvblF1YXRlcm5pb24ocm90YXRpb25RdWF0ZXJuaW9uKSB7XG4gIGNvbnN0IHJvdGF0aW9uUXVhdGVybmlvbkNvbXBvbmVudHMgPSByb3RhdGlvblF1YXRlcm5pb24sICAvLy9cbiAgICAgICAgZmlyc3RSb3RhdGlvblF1YXRlcm5pb25Db21wb25lbnQgPSBmaXJzdChyb3RhdGlvblF1YXRlcm5pb25Db21wb25lbnRzKSxcbiAgICAgICAgc2Vjb25kUm90YXRpb25RdWF0ZXJuaW9uQ29tcG9uZW50ID0gc2Vjb25kKHJvdGF0aW9uUXVhdGVybmlvbkNvbXBvbmVudHMpLFxuICAgICAgICB0aGlyZFJvdGF0aW9uUXVhdGVybmlvbkNvbXBvbmVudCA9IHRoaXJkKHJvdGF0aW9uUXVhdGVybmlvbkNvbXBvbmVudHMpLFxuICAgICAgICBmb3VydGhSb3RhdGlvblF1YXRlcm5pb25Db21wb25lbnQgPSBmb3VydGgocm90YXRpb25RdWF0ZXJuaW9uQ29tcG9uZW50cyksXG4gICAgICAgIGludmVyc2VSb3RhdGlvblF1YXRlcm5pb24gPSBbXG4gICAgICAgICAgZmlyc3RSb3RhdGlvblF1YXRlcm5pb25Db21wb25lbnQsXG4gICAgICAgICAgLXNlY29uZFJvdGF0aW9uUXVhdGVybmlvbkNvbXBvbmVudCxcbiAgICAgICAgICAtdGhpcmRSb3RhdGlvblF1YXRlcm5pb25Db21wb25lbnQsXG4gICAgICAgICAgLWZvdXJ0aFJvdGF0aW9uUXVhdGVybmlvbkNvbXBvbmVudFxuICAgICAgICBdO1xuXG4gIHJldHVybiBpbnZlcnNlUm90YXRpb25RdWF0ZXJuaW9uO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlRm9yd2FyZHNSb3RhdGlvblF1YXRlcm5pb24ocm90YXRpb25RdWF0ZXJuaW9uKSB7XG4gIGNvbnN0IGZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uID0gcm90YXRpb25RdWF0ZXJuaW9uOyAgLy8vXG5cbiAgcmV0dXJuIGZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlQmFja3dhcmRzUm90YXRpb25RdWF0ZXJuaW9uKHJvdGF0aW9uUXVhdGVybmlvbikge1xuICBjb25zdCBpbnZlcnNlUm90YXRpb25RdWF0ZXJuaW9uID0gY2FsY3VsYXRlSW52ZXJzZVJvdGF0aW9uUXVhdGVybmlvbihyb3RhdGlvblF1YXRlcm5pb24pLFxuICAgICAgICBiYWNrd2FyZHNSb3RhdGlvblF1YXRlcm5pb24gPSBpbnZlcnNlUm90YXRpb25RdWF0ZXJuaW9uOyAgLy8vXG5cbiAgcmV0dXJuIGJhY2t3YXJkc1JvdGF0aW9uUXVhdGVybmlvbjtcblxufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlQXJiaXRyYXJ5Um90YXRpb25RdWF0ZXJuaW9uKG5vcm1hbCkge1xuICBjb25zdCBleHRlbnQgPSBub3JtYWwuZ2V0RXh0ZW50KCksXG4gICAgICAgIHVuaXROb3JtYWwgPSBleHRlbnQsICAvLy9cbiAgICAgICAgekF4aXMgPSBbIDAsIDAsIDEgXSxcbiAgICAgICAgZG90UHJvZHVjdE9mVW5pdE5vcm1hbEFuZFpBeGlzID0gZG90Myh1bml0Tm9ybWFsLCB6QXhpcyksXG4gICAgICAgIGNyb3NzUHJvZHVjdE9mVW5pdE5vcm1hbEFuZFpBeGlzID0gY3Jvc3MzKHVuaXROb3JtYWwsIHpBeGlzKSxcbiAgICAgICAgYW5nbGVPZlJvdGF0aW9uQ29zaW5lID0gZG90UHJvZHVjdE9mVW5pdE5vcm1hbEFuZFpBeGlzLCAvLy9cbiAgICAgICAgYW5nbGVPZlJvdGF0aW9uQ29zaW5lQWJzb2x1dGVWYWx1ZSA9IE1hdGguYWJzKGFuZ2xlT2ZSb3RhdGlvbkNvc2luZSksXG4gICAgICAgIGFuZ2xlT2ZSb3RhdGlvbkNvc2luZUFic29sdXRlVmFsdWVBcHByb3hpbWF0ZWx5RXF1YWxUb09uZSA9IGlzQXBwcm94aW1hdGVseUVxdWFsVG9PbmUoYW5nbGVPZlJvdGF0aW9uQ29zaW5lQWJzb2x1dGVWYWx1ZSksXG4gICAgICAgIGF4aXNPZlJvdGF0aW9uID0gYW5nbGVPZlJvdGF0aW9uQ29zaW5lQWJzb2x1dGVWYWx1ZUFwcHJveGltYXRlbHlFcXVhbFRvT25lID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgWyAxLCAwLCAwIF0gOiAvLy9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICBjcm9zc1Byb2R1Y3RPZlVuaXROb3JtYWxBbmRaQXhpcyxcbiAgICAgICAgdW5pdEF4aXNPZlJvdGF0aW9uID0gbm9ybWFsaXNlMyhheGlzT2ZSb3RhdGlvbiksXG4gICAgICAgIGhhbGZBbmdsZU9mUm90YXRpb25Db3NpbmUgPSBjYWxjdWxhdGVIYWxmQW5nbGVDb3NpbmUoYW5nbGVPZlJvdGF0aW9uQ29zaW5lKSxcbiAgICAgICAgaGFsZkFuZ2xlT2ZSb3RhdGlvblNpbmUgPSBjYWxjdWxhdGVIYWxmQW5nbGVTaW5lKGFuZ2xlT2ZSb3RhdGlvbkNvc2luZSksXG4gICAgICAgIHVuaXRBeGlzT2ZSb3RhdGlvbkNvbXBvbmVudHMgPSB1bml0QXhpc09mUm90YXRpb24sICAvLy9cbiAgICAgICAgZmlyc3RBeGlzT2ZSb3RhdGlvbkNvbXBvbmVudCA9IGZpcnN0KHVuaXRBeGlzT2ZSb3RhdGlvbkNvbXBvbmVudHMpLFxuICAgICAgICBzZWNvbmRBeGlzT2ZSb3RhdGlvbkNvbXBvbmVudCA9IHNlY29uZCh1bml0QXhpc09mUm90YXRpb25Db21wb25lbnRzKSxcbiAgICAgICAgdGhpcmRBeGlzT2ZSb3RhdGlvbkNvbXBvbmVudCA9IHRoaXJkKHVuaXRBeGlzT2ZSb3RhdGlvbkNvbXBvbmVudHMpLFxuICAgICAgICBhcmJpdHJhcnlSb3RhdGlvblF1YXRlcm5pb24gPSBbXG4gICAgICAgICAgaGFsZkFuZ2xlT2ZSb3RhdGlvbkNvc2luZSxcbiAgICAgICAgICBmaXJzdEF4aXNPZlJvdGF0aW9uQ29tcG9uZW50ICogaGFsZkFuZ2xlT2ZSb3RhdGlvblNpbmUsXG4gICAgICAgICAgc2Vjb25kQXhpc09mUm90YXRpb25Db21wb25lbnQgKiBoYWxmQW5nbGVPZlJvdGF0aW9uU2luZSxcbiAgICAgICAgICB0aGlyZEF4aXNPZlJvdGF0aW9uQ29tcG9uZW50ICogaGFsZkFuZ2xlT2ZSb3RhdGlvblNpbmVcbiAgICAgICAgXTtcblxuICByZXR1cm4gYXJiaXRyYXJ5Um90YXRpb25RdWF0ZXJuaW9uO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlUm90YXRpb25BYm91dFpBeGlzUXVhdGVybmlvbihtYXNraW5nRWRnZSkge1xuICBjb25zdCBtYXNraW5nRWRnZUV4dGVudCA9IG1hc2tpbmdFZGdlLmdldEV4dGVudCgpLFxuICAgICAgICB1bml0TWFza2luZ0VkZ2VFeHRlbnQgPSBub3JtYWxpc2UzKG1hc2tpbmdFZGdlRXh0ZW50KSxcbiAgICAgICAgdW5pdE1hc2tpbmdFZGdlRXh0ZW50Q29tcG9uZW50cyA9IHVuaXRNYXNraW5nRWRnZUV4dGVudCwgIC8vL1xuICAgICAgICBmaXJzdFVuaXRNYXNraW5nRWRnZUV4dGVudENvbXBvbmVudCA9IGZpcnN0KHVuaXRNYXNraW5nRWRnZUV4dGVudENvbXBvbmVudHMpLFxuICAgICAgICBzZWNvbmRVbml0TWFza2luZ0VkZ2VFeHRlbnRDb21wb25lbnQgPSBzZWNvbmQodW5pdE1hc2tpbmdFZGdlRXh0ZW50Q29tcG9uZW50cyksXG4gICAgICAgIGFuZ2xlT2ZSb3RhdGlvblNpbmUgPSBmaXJzdFVuaXRNYXNraW5nRWRnZUV4dGVudENvbXBvbmVudCwgIC8vL1xuICAgICAgICBhbmdsZU9mUm90YXRpb25Db3NpbmUgPSBzZWNvbmRVbml0TWFza2luZ0VkZ2VFeHRlbnRDb21wb25lbnQsICAvLy9cbiAgICAgICAgaGFsZkFuZ2xlT2ZSb3RhdGlvbkNvc2luZSA9IGNhbGN1bGF0ZUhhbGZBbmdsZUNvc2luZShhbmdsZU9mUm90YXRpb25Db3NpbmUpLFxuICAgICAgICBoYWxmQW5nbGVPZlJvdGF0aW9uU2luZSA9IChhbmdsZU9mUm90YXRpb25TaW5lID4gMCApID9cbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgK2NhbGN1bGF0ZUhhbGZBbmdsZVNpbmUoYW5nbGVPZlJvdGF0aW9uQ29zaW5lKSA6XG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgLWNhbGN1bGF0ZUhhbGZBbmdsZVNpbmUoYW5nbGVPZlJvdGF0aW9uQ29zaW5lKSxcbiAgICAgICAgcm90YXRpb25BYm91dFpBeGlzUXVhdGVybmlvbiA9IFtcbiAgICAgICAgICBoYWxmQW5nbGVPZlJvdGF0aW9uQ29zaW5lLFxuICAgICAgICAgIDAsXG4gICAgICAgICAgMCxcbiAgICAgICAgICBoYWxmQW5nbGVPZlJvdGF0aW9uU2luZVxuICAgICAgICBdO1xuXG4gIHJldHVybiByb3RhdGlvbkFib3V0WkF4aXNRdWF0ZXJuaW9uO1xufVxuXG5mdW5jdGlvbiBoYW1pbHRvblByb2R1Y3QocXVhdGVybmlvbkEsIHF1YXRlcm5pb25CKSB7XG4gIGNvbnN0IGExID0gcXVhdGVybmlvbkFbMF0sXG4gICAgICAgIGIxID0gcXVhdGVybmlvbkFbMV0sXG4gICAgICAgIGMxID0gcXVhdGVybmlvbkFbMl0sXG4gICAgICAgIGQxID0gcXVhdGVybmlvbkFbM10sXG4gICAgICAgIGEyID0gcXVhdGVybmlvbkJbMF0sXG4gICAgICAgIGIyID0gcXVhdGVybmlvbkJbMV0sXG4gICAgICAgIGMyID0gcXVhdGVybmlvbkJbMl0sXG4gICAgICAgIGQyID0gcXVhdGVybmlvbkJbM10sXG4gICAgICAgIGEgPSBhMSAqIGEyIC0gYjEgKiBiMiAtIGMxICogYzIgLSBkMSAqIGQyLFxuICAgICAgICBiID0gYTEgKiBiMiArIGIxICogYTIgKyBjMSAqIGQyIC0gZDEgKiBjMixcbiAgICAgICAgYyA9IGExICogYzIgLSBiMSAqIGQyICsgYzEgKiBhMiArIGQxICogYjIsXG4gICAgICAgIGQgPSBhMSAqIGQyICsgYjEgKiBjMiAtIGMxICogYjIgKyBkMSAqIGEyLFxuICAgICAgICBxdWF0ZXJuaW9uID0gWyBhLCBiLCBjLCBkIF07XG5cbiAgcmV0dXJuIHF1YXRlcm5pb247XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IHJvdGF0ZUltYWdpbmFyeVF1YXRlcm5pb24sIGNhbGN1bGF0ZUludmVyc2VSb3RhdGlvblF1YXRlcm5pb24gfSBmcm9tIFwiLi4vdXRpbGl0aWVzL3F1YXRlcm5pb25cIjtcblxuZXhwb3J0IGZ1bmN0aW9uIHJvdGF0ZVBvc2l0aW9uKHBvc2l0aW9uLCByb3RhdGlvblF1YXRlcm5pb24pIHtcbiAgY29uc3QgaW1hZ2luYXJ5UXVhdGVybmlvbiA9IGltYWdpbmFyeVF1YXRlcm5pb25Gcm9tUG9zaXRpb24ocG9zaXRpb24pLFxuICAgICAgICBpbnZlcnNlUm90YXRpb25RdWF0ZXJuaW9uID0gY2FsY3VsYXRlSW52ZXJzZVJvdGF0aW9uUXVhdGVybmlvbihyb3RhdGlvblF1YXRlcm5pb24pLFxuICAgICAgICByb3RhdGVkSW1hZ2luYXJ5UXVhdGVybmlvbiA9IHJvdGF0ZUltYWdpbmFyeVF1YXRlcm5pb24oaW1hZ2luYXJ5UXVhdGVybmlvbiwgcm90YXRpb25RdWF0ZXJuaW9uLCBpbnZlcnNlUm90YXRpb25RdWF0ZXJuaW9uKTtcblxuICBwb3NpdGlvbiA9IHBvc2l0aW9uRnJvbUltYWdpbmFyeVF1YXRlcm5pb24ocm90YXRlZEltYWdpbmFyeVF1YXRlcm5pb24pO1xuXG4gIHJldHVybiBwb3NpdGlvbjtcbn1cblxuZnVuY3Rpb24gaW1hZ2luYXJ5UXVhdGVybmlvbkZyb21Qb3NpdGlvbihwb3NpdGlvbikgeyByZXR1cm4gWzAsIC4uLnBvc2l0aW9uXTsgfSAgLy8vXG5cbmZ1bmN0aW9uIHBvc2l0aW9uRnJvbUltYWdpbmFyeVF1YXRlcm5pb24oaW1hZ2luYXJ5UXVhdGVybmlvbikgeyByZXR1cm4gaW1hZ2luYXJ5UXVhdGVybmlvbi5zbGljZSgxKTsgfSAgLy8vXG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IGZpcnN0LCBzZWNvbmQgfSBmcm9tIFwiLi4vdXRpbGl0aWVzL2FycmF5XCI7XG5pbXBvcnQgeyBhZGQzLCBzdWJ0cmFjdDMsIHNjYWxlMyB9IGZyb20gXCIuLi9tYXRocy92ZWN0b3JcIjtcbmltcG9ydCB7IGlzQXBwcm94aW1hdGVseUVxdWFsVG9aZXJvIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9hcHByb3hpbWF0ZVwiO1xuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlSW50ZXJzZWN0aW9uKGVkZ2UsIGZpcnN0UG9zaXRpb25Db21wb25lbnQpIHtcbiAgbGV0IGludGVyc2VjdGlvbiA9IG51bGw7XG5cbiAgY29uc3QgZWRnZU5vblBhcmFsbGVsID0gaXNFZGdlTm9uUGFyYWxsZWwoZWRnZSk7XG5cbiAgaWYgKGVkZ2VOb25QYXJhbGxlbCkge1xuICAgIGNvbnN0IGVkZ2VJbnRlcnNlY3Rpb24gPSBjYWxjdWxhdGVFZGdlSW50ZXJzZWN0aW9uKGVkZ2UsIGZpcnN0UG9zaXRpb25Db21wb25lbnQpLFxuICAgICAgICAgIGVkZ2VJbnRlcnNlY3Rpb25Ob25Ucml2aWFsID0gKChlZGdlSW50ZXJzZWN0aW9uID4gMCApICYmIChlZGdlSW50ZXJzZWN0aW9uIDwgMSkpO1xuXG4gICAgaWYgKGVkZ2VJbnRlcnNlY3Rpb25Ob25Ucml2aWFsKSB7XG4gICAgICBpbnRlcnNlY3Rpb24gPSBlZGdlSW50ZXJzZWN0aW9uOyAgLy8vXG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIGludGVyc2VjdGlvbjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbGN1bGF0ZU5vbk51bGxJbnRlcnNlY3Rpb25zKGludGVyc2VjdGlvbnMpIHtcbiAgY29uc3Qgbm9uTnVsbEludGVyc2VjdGlvbnMgPSBpbnRlcnNlY3Rpb25zLnJlZHVjZSgobm9uTnVsbEludGVyc2VjdGlvbnMsIGludGVyc2VjdGlvbikgPT4ge1xuICAgIGlmIChpbnRlcnNlY3Rpb24gIT09IG51bGwpIHtcbiAgICAgIGNvbnN0IG5vbk51bGxJbnRlcnNlY3Rpb24gPSBpbnRlcnNlY3Rpb247IC8vL1xuXG4gICAgICBub25OdWxsSW50ZXJzZWN0aW9ucy5wdXNoKG5vbk51bGxJbnRlcnNlY3Rpb24pO1xuICAgIH1cblxuICAgIHJldHVybiBub25OdWxsSW50ZXJzZWN0aW9ucztcbiAgfSwgW10pO1xuXG4gIHJldHVybiBub25OdWxsSW50ZXJzZWN0aW9ucztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbGN1bGF0ZU51bGxJbnRlcnNlY3Rpb25JbmRleChpbnRlcnNlY3Rpb25zKSB7XG4gIGNvbnN0IG51bGxJbnRlcnNlY3Rpb25JbmRleCA9IGludGVyc2VjdGlvbnMucmVkdWNlKChudWxsSW50ZXJzZWN0aW9uSW5kZXgsIGludGVyc2VjdGlvbiwgaW5kZXgpID0+IHtcbiAgICBpZiAobnVsbEludGVyc2VjdGlvbkluZGV4ID09PSBudWxsKSB7XG4gICAgICBpZiAoaW50ZXJzZWN0aW9uID09PSBudWxsKSB7XG4gICAgICAgIG51bGxJbnRlcnNlY3Rpb25JbmRleCA9IGluZGV4O1xuICAgICAgfVxuICAgIH1cblxuICAgIHJldHVybiBudWxsSW50ZXJzZWN0aW9uSW5kZXg7XG4gIH0sIG51bGwpO1xuXG4gIHJldHVybiBudWxsSW50ZXJzZWN0aW9uSW5kZXg7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYWxjdWxhdGVOb25OdWxsSW50ZXJzZWN0aW9uSW5kZXgoaW50ZXJzZWN0aW9ucykge1xuICBjb25zdCBudWxsSW50ZXJzZWN0aW9uSW5kZXggPSBpbnRlcnNlY3Rpb25zLnJlZHVjZSgobnVsbEludGVyc2VjdGlvbkluZGV4LCBpbnRlcnNlY3Rpb24sIGluZGV4KSA9PiB7XG4gICAgaWYgKG51bGxJbnRlcnNlY3Rpb25JbmRleCA9PT0gbnVsbCkge1xuICAgICAgaWYgKGludGVyc2VjdGlvbiAhPT0gbnVsbCkge1xuICAgICAgICBudWxsSW50ZXJzZWN0aW9uSW5kZXggPSBpbmRleDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gbnVsbEludGVyc2VjdGlvbkluZGV4O1xuICB9LCBudWxsKTtcblxuICByZXR1cm4gbnVsbEludGVyc2VjdGlvbkluZGV4O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlSW50ZXJtZWRpYXRlVmVydGV4UG9zaXRpb24oc3RhcnRWZXJ0ZXhQb3NpdGlvbiwgZW5kVmVydGV4UG9zaXRpb24sIGludGVyc2VjdGlvbikge1xuICBjb25zdCBleHRlbnQgPSBzdWJ0cmFjdDMoZW5kVmVydGV4UG9zaXRpb24sIHN0YXJ0VmVydGV4UG9zaXRpb24pLFxuICAgICAgICBvZmZzZXQgPSBzY2FsZTMoZXh0ZW50LCBpbnRlcnNlY3Rpb24pLFxuICAgICAgICBpbnRlcm1lZGlhdGVWZXJ0ZXhQb3NpdGlvbiA9IGFkZDMoc3RhcnRWZXJ0ZXhQb3NpdGlvbiwgb2Zmc2V0KTtcblxuICByZXR1cm4gaW50ZXJtZWRpYXRlVmVydGV4UG9zaXRpb247XG59XG5cbmZ1bmN0aW9uIGlzRWRnZU5vblBhcmFsbGVsKGVkZ2UpIHtcbiAgY29uc3QgZWRnZUV4dGVudCA9IGVkZ2UuZ2V0RXh0ZW50KCksXG4gICAgICAgIGVkZ2VFeHRlbnRDb21wb25lbnRzID0gZWRnZUV4dGVudCwgLy8vXG4gICAgICAgIGZpcnN0RWRnZUV4dGVudENvbXBvbmVudCA9IGZpcnN0KGVkZ2VFeHRlbnRDb21wb25lbnRzKSxcbiAgICAgICAgc2Vjb25kRWRnZUV4dGVudENvbXBvbmVudCA9IHNlY29uZChlZGdlRXh0ZW50Q29tcG9uZW50cyksXG4gICAgICAgIGVkZ2VBbmdsZVRhbmdlbnQgPSBmaXJzdEVkZ2VFeHRlbnRDb21wb25lbnQgLyBzZWNvbmRFZGdlRXh0ZW50Q29tcG9uZW50LFxuICAgICAgICBlZGdlQW5nbGVUYW5nZW50QXBwcm94aW1hdGVseUVxdWFsVG9aZXJvID0gaXNBcHByb3hpbWF0ZWx5RXF1YWxUb1plcm8oZWRnZUFuZ2xlVGFuZ2VudCksXG4gICAgICAgIGVkZ2VQYXJhbGxlbCA9IGVkZ2VBbmdsZVRhbmdlbnRBcHByb3hpbWF0ZWx5RXF1YWxUb1plcm8sIC8vL1xuICAgICAgICBlZGdlTm9uUGFyYWxsZWwgPSAhZWRnZVBhcmFsbGVsO1xuXG4gIHJldHVybiBlZGdlTm9uUGFyYWxsZWw7XG59XG5cbmZ1bmN0aW9uIGNhbGN1bGF0ZUVkZ2VJbnRlcnNlY3Rpb24oZWRnZSwgZmlyc3RQb3NpdGlvbkNvbXBvbmVudCkge1xuICBjb25zdCBlZGdlRXh0ZW50ID0gZWRnZS5nZXRFeHRlbnQoKSxcbiAgICAgICAgZWRnZVBvc2l0aW9uID0gZWRnZS5nZXRQb3NpdGlvbigpLFxuICAgICAgICBlZGdlRXh0ZW50Q29tcG9uZW50cyA9IGVkZ2VFeHRlbnQsIC8vL1xuICAgICAgICBlZGdlUG9zaXRpb25Db21wb25lbnRzID0gZWRnZVBvc2l0aW9uLCAvLy9cbiAgICAgICAgZmlyc3RFZGdlRXh0ZW50Q29tcG9uZW50ID0gZmlyc3QoZWRnZUV4dGVudENvbXBvbmVudHMpLFxuICAgICAgICBmaXJzdEVkZ2VQb3NpdGlvbkNvbXBvbmVudCA9IGZpcnN0KGVkZ2VQb3NpdGlvbkNvbXBvbmVudHMpLFxuICAgICAgICBlZGdlSW50ZXJzZWN0aW9uID0gKGZpcnN0UG9zaXRpb25Db21wb25lbnQgLSBmaXJzdEVkZ2VQb3NpdGlvbkNvbXBvbmVudCkgLyBmaXJzdEVkZ2VFeHRlbnRDb21wb25lbnQ7XG5cbiAgcmV0dXJuIGVkZ2VJbnRlcnNlY3Rpb247XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IGZpcnN0IH0gZnJvbSBcIi4uL3V0aWxpdGllcy9hcnJheVwiO1xuaW1wb3J0IHsgcm90YXRlUG9zaXRpb24gfSBmcm9tIFwiLi4vdXRpbGl0aWVzL3JvdGF0aW9uXCI7XG5pbXBvcnQgeyBjYWxjdWxhdGVJbnRlcnNlY3Rpb24gfSBmcm9tIFwiLi4vdXRpbGl0aWVzL2ludGVyc2VjdGlvblwiO1xuaW1wb3J0IHsgY2FsY3VsYXRlUm90YXRpb25BYm91dFpBeGlzUXVhdGVybmlvbiwgY2FsY3VsYXRlRm9yd2FyZHNSb3RhdGlvblF1YXRlcm5pb24sIGNhbGN1bGF0ZUJhY2t3YXJkc1JvdGF0aW9uUXVhdGVybmlvbiB9IGZyb20gXCIuLi91dGlsaXRpZXMvcXVhdGVybmlvblwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBWZXJ0aWNhbExpbmUge1xuICBjb25zdHJ1Y3RvcihmaXJzdFBvc2l0aW9uQ29tcG9uZW50LCBmb3J3YXJkc1JvdGF0aW9uUXVhdGVybmlvbiwgYmFja3dhcmRzUm90YXRpb25RdWF0ZXJuaW9uKSB7XG4gICAgdGhpcy5maXJzdFBvc2l0aW9uQ29tcG9uZW50ID0gZmlyc3RQb3NpdGlvbkNvbXBvbmVudDtcbiAgICB0aGlzLmZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uID0gZm9yd2FyZHNSb3RhdGlvblF1YXRlcm5pb247XG4gICAgdGhpcy5iYWNrd2FyZHNSb3RhdGlvblF1YXRlcm5pb24gPSBiYWNrd2FyZHNSb3RhdGlvblF1YXRlcm5pb247XG4gIH1cblxuICBnZXRGaXJzdFBvc2l0aW9uQ29tcG9uZW50KCkge1xuICAgIHJldHVybiB0aGlzLmZpcnN0UG9zaXRpb25Db21wb25lbnQ7XG4gIH1cbiAgXG4gIGdldEZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uKCkge1xuICAgIHJldHVybiB0aGlzLmZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uO1xuICB9XG5cbiAgZ2V0QmFja3dhcmRzUm90YXRpb25RdWF0ZXJuaW9uKCkge1xuICAgIHJldHVybiB0aGlzLmJhY2t3YXJkc1JvdGF0aW9uUXVhdGVybmlvbjtcbiAgfVxuXG4gIHNwbGl0RmFjZXQoZmFjZXQsIHNtYWxsZXJGYWNldHMsIG1hcmdpbk9mRXJyb3IpIHtcbiAgICBjb25zdCBlZGdlcyA9IGZhY2V0LmdldEVkZ2VzKCksXG4gICAgICAgICAgaW50ZXJzZWN0aW9ucyA9IGVkZ2VzLm1hcCgoZWRnZSkgPT4ge1xuICAgICAgICAgICAgY29uc3QgaW50ZXJzZWN0aW9uID0gY2FsY3VsYXRlSW50ZXJzZWN0aW9uKGVkZ2UsIHRoaXMuZmlyc3RQb3NpdGlvbkNvbXBvbmVudCk7XG5cbiAgICAgICAgICAgIHJldHVybiBpbnRlcnNlY3Rpb247XG4gICAgICAgICAgfSk7XG5cbiAgICBmYWNldC5zcGxpdFdpdGhJbnRlcnNlY3Rpb25zKGludGVyc2VjdGlvbnMsIHNtYWxsZXJGYWNldHMsIG1hcmdpbk9mRXJyb3IpO1xuICB9XG5cbiAgc3BsaXRGYWNldHMoZmFjZXRzLCBtYXJnaW5PZkVycm9yKSB7XG4gICAgY29uc3Qgc21hbGxlckZhY2V0cyA9IFtdO1xuXG4gICAgZmFjZXRzLmZvckVhY2goKGZhY2V0KSA9PiB7XG4gICAgICBmYWNldC5yb3RhdGUodGhpcy5mb3J3YXJkc1JvdGF0aW9uUXVhdGVybmlvbik7XG5cbiAgICAgIHRoaXMuc3BsaXRGYWNldChmYWNldCwgc21hbGxlckZhY2V0cywgbWFyZ2luT2ZFcnJvcik7XG4gICAgfSk7XG5cbiAgICBzbWFsbGVyRmFjZXRzLmZvckVhY2goKHNtYWxsZXJGYWNldCkgPT4ge1xuICAgICAgc21hbGxlckZhY2V0LnJvdGF0ZSh0aGlzLmJhY2t3YXJkc1JvdGF0aW9uUXVhdGVybmlvbik7XG4gICAgfSk7XG5cbiAgICByZXR1cm4gc21hbGxlckZhY2V0cztcbiAgfVxuXG4gIHN0YXRpYyBmcm9tTWFza2luZ0VkZ2UobWFza2luZ0VkZ2UpIHtcbiAgICBjb25zdCBtYXNraW5nRWRnZVBvc2l0aW9uID0gbWFza2luZ0VkZ2UuZ2V0UG9zaXRpb24oKSxcbiAgICAgICAgICByb3RhdGlvbkFib3V0WkF4aXNRdWF0ZXJuaW9uID0gY2FsY3VsYXRlUm90YXRpb25BYm91dFpBeGlzUXVhdGVybmlvbihtYXNraW5nRWRnZSksXG4gICAgICAgICAgcm90YXRpb25RdWF0ZXJuaW9uID0gcm90YXRpb25BYm91dFpBeGlzUXVhdGVybmlvbiwgIC8vL1xuICAgICAgICAgIGZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uID0gY2FsY3VsYXRlRm9yd2FyZHNSb3RhdGlvblF1YXRlcm5pb24ocm90YXRpb25RdWF0ZXJuaW9uKSxcbiAgICAgICAgICBiYWNrd2FyZHNSb3RhdGlvblF1YXRlcm5pb24gPSBjYWxjdWxhdGVCYWNrd2FyZHNSb3RhdGlvblF1YXRlcm5pb24ocm90YXRpb25RdWF0ZXJuaW9uKSxcbiAgICAgICAgICBwb3NpdGlvbiA9IHJvdGF0ZVBvc2l0aW9uKG1hc2tpbmdFZGdlUG9zaXRpb24sIHJvdGF0aW9uUXVhdGVybmlvbiksXG4gICAgICAgICAgcG9zaXRpb25Db21wb25lbnRzID0gcG9zaXRpb24sIC8vL1xuICAgICAgICAgIGZpcnN0UG9zaXRpb25Db21wb25lbnQgPSBmaXJzdChwb3NpdGlvbkNvbXBvbmVudHMpLFxuICAgICAgICAgIHZlcnRpY2FsTGluZSA9IG5ldyBWZXJ0aWNhbExpbmUoZmlyc3RQb3NpdGlvbkNvbXBvbmVudCwgZm9yd2FyZHNSb3RhdGlvblF1YXRlcm5pb24sIGJhY2t3YXJkc1JvdGF0aW9uUXVhdGVybmlvbik7XG5cbiAgICByZXR1cm4gdmVydGljYWxMaW5lO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBmdW5jdGlvbiByb3RhdGVWZXJ0aWNlcyh2ZXJ0aWNlcywgcm90YXRpb25RdWF0ZXJuaW9uKSB7XG4gIGNvbnN0IHJvdGF0ZWRWZXJ0aWNlcyA9IHZlcnRpY2VzLm1hcCgodmVydGV4KSA9PiB7XG4gICAgY29uc3Qgcm90YXRlZFZlcnRleCA9IHZlcnRleC5jbG9uZSgpOyAgLy8vXG5cbiAgICByb3RhdGVkVmVydGV4LnJvdGF0ZShyb3RhdGlvblF1YXRlcm5pb24pO1xuXG4gICAgcmV0dXJuIHJvdGF0ZWRWZXJ0ZXg7XG4gIH0pO1xuXG4gIHJldHVybiByb3RhdGVkVmVydGljZXM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB2ZXJ0aWNlc0Zyb21Db29yZGluYXRlVHVwbGVzQW5kSW5kZXhUdXBsZShjb29yZGluYXRlVHVwbGVzLCBpbmRleFR1cGxlLCBWZXJ0ZXgpIHsgIC8vL1xuICBjb25zdCBpbmRleGVzID0gaW5kZXhUdXBsZSwgLy8vXG4gICAgICAgIHZlcnRpY2VzID0gaW5kZXhlcy5tYXAoKGluZGV4KSA9PiB7XG4gICAgICAgICAgY29uc3QgY29vcmRpbmF0ZVR1cGxlID0gY29vcmRpbmF0ZVR1cGxlc1tpbmRleF0sXG4gICAgICAgICAgICAgICAgdmVydGV4ID0gVmVydGV4LmZyb21Db29yZGluYXRlVHVwbGUoY29vcmRpbmF0ZVR1cGxlKTtcblxuICAgICAgICAgIHJldHVybiB2ZXJ0ZXg7XG4gICAgICAgIH0pO1xuXG4gIHJldHVybiB2ZXJ0aWNlcztcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IE1hc2tpbmdFZGdlIGZyb20gXCIuL2VkZ2UvbWFza2luZ1wiO1xuaW1wb3J0IFZlcnRpY2FsTGluZSBmcm9tIFwiLi92ZXJ0aWNhbExpbmVcIjtcblxuaW1wb3J0IHsgYWRkLCBzZXBhcmF0ZSB9IGZyb20gXCIuLi91dGlsaXRpZXMvYXJyYXlcIjtcbmltcG9ydCB7IHJvdGF0ZVZlcnRpY2VzIH0gZnJvbSBcIi4uL3V0aWxpdGllcy92ZXJ0aWNlc1wiO1xuaW1wb3J0IHsgVkVSVElDRVNfTEVOR1RIIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuaW1wb3J0IHsgY2FsY3VsYXRlRm9yd2FyZHNSb3RhdGlvblF1YXRlcm5pb24sIGNhbGN1bGF0ZUFyYml0cmFyeVJvdGF0aW9uUXVhdGVybmlvbiwgY2FsY3VsYXRlQmFja3dhcmRzUm90YXRpb25RdWF0ZXJuaW9uIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9xdWF0ZXJuaW9uXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1hc2tpbmdGYWNldCB7XG4gIGNvbnN0cnVjdG9yKG1hc2tpbmdFZGdlcywgdmVydGljYWxMaW5lcywgZm9yd2FyZHNSb3RhdGlvblF1YXRlcm5pb24sIGJhY2t3YXJkc1JvdGF0aW9uUXVhdGVybmlvbikge1xuICAgIHRoaXMubWFza2luZ0VkZ2VzID0gbWFza2luZ0VkZ2VzO1xuICAgIHRoaXMudmVydGljYWxMaW5lcyA9IHZlcnRpY2FsTGluZXM7XG4gICAgdGhpcy5mb3J3YXJkc1JvdGF0aW9uUXVhdGVybmlvbiA9IGZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uO1xuICAgIHRoaXMuYmFja3dhcmRzUm90YXRpb25RdWF0ZXJuaW9uID0gYmFja3dhcmRzUm90YXRpb25RdWF0ZXJuaW9uO1xuICB9XG5cbiAgZ2V0TWFza2luZ0VkZ2VzKCkge1xuICAgIHJldHVybiB0aGlzLm1hc2tpbmdFZGdlcztcbiAgfVxuXG4gIGdldFZlcnRpY2FsTGluZXMoKSB7XG4gICAgcmV0dXJuIHRoaXMudmVydGljYWxMaW5lcztcbiAgfVxuXG4gIGdldEZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uKCkge1xuICAgIHJldHVybiB0aGlzLmZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uO1xuICB9XG5cbiAgZ2V0QmFja3dhcmRzUm90YXRpb25RdWF0ZXJuaW9uKCkge1xuICAgIHJldHVybiB0aGlzLmJhY2t3YXJkc1JvdGF0aW9uUXVhdGVybmlvbjtcbiAgfVxuXG4gIG1hc2tGYWNldChmYWNldCwgdW5tYXNrZWRGYWNldHMsIG1hcmdpbk9mRXJyb3IpIHtcbiAgICBjb25zdCB1bm1hc2tlZEZhY2V0ID0gZmFjZXQuY2xvbmUoKTsgIC8vL1xuXG4gICAgZmFjZXQucm90YXRlKHRoaXMuZm9yd2FyZHNSb3RhdGlvblF1YXRlcm5pb24pO1xuXG4gICAgY29uc3QgbWFza2luZ0ZhY2V0ID0gdGhpcywgIC8vL1xuICAgICAgICAgIHNtYWxsZXJGYWNldHMgPSB0aGlzLnNwbGl0RmFjZXQoZmFjZXQsIG1hcmdpbk9mRXJyb3IpLFxuICAgICAgICAgIG1hc2tlZFNtYWxsZXJGYWNldHMgPSBbXSxcbiAgICAgICAgICB1bm1hc2tlZFNtYWxsZXJGYWNldHMgPSBbXTtcblxuICAgIHNlcGFyYXRlKHNtYWxsZXJGYWNldHMsIG1hc2tlZFNtYWxsZXJGYWNldHMsIHVubWFza2VkU21hbGxlckZhY2V0cywgKHNtYWxsZXJGYWNldCkgPT4ge1xuICAgICAgY29uc3Qgc21hbGxlckZhY2V0TWFza2VkID0gc21hbGxlckZhY2V0LmlzTWFza2VkKG1hc2tpbmdGYWNldCk7XG5cbiAgICAgIHJldHVybiBzbWFsbGVyRmFjZXRNYXNrZWQ7XG4gICAgfSk7XG5cbiAgICBjb25zdCBtYXNrZWRTbWFsbGVyRmFjZXRzTGVuZ3RoID0gbWFza2VkU21hbGxlckZhY2V0cy5sZW5ndGg7XG5cbiAgICBpZiAobWFza2VkU21hbGxlckZhY2V0c0xlbmd0aCA9PT0gMCkge1xuICAgICAgdW5tYXNrZWRGYWNldHMucHVzaCh1bm1hc2tlZEZhY2V0KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdW5tYXNrZWRTbWFsbGVyRmFjZXRzLmZvckVhY2goKHVubWFza2VkU21hbGxlckZhY2V0KSA9PiB7XG4gICAgICAgIHVubWFza2VkU21hbGxlckZhY2V0LnJvdGF0ZSh0aGlzLmJhY2t3YXJkc1JvdGF0aW9uUXVhdGVybmlvbik7XG4gICAgICB9KTtcblxuICAgICAgYWRkKHVubWFza2VkRmFjZXRzLCB1bm1hc2tlZFNtYWxsZXJGYWNldHMpO1xuICAgIH1cbiAgfVxuICBcbiAgc3BsaXRGYWNldChmYWNldCwgbWFyZ2luT2ZFcnJvcikge1xuICAgIGxldCBmYWNldHMgPSBbXG4gICAgICAgICAgZmFjZXRcbiAgICAgICAgXSxcbiAgICAgICAgc21hbGxlckZhY2V0cyA9IGZhY2V0czsgLy8vXG5cbiAgICB0aGlzLnZlcnRpY2FsTGluZXMuZm9yRWFjaCgodmVydGljYWxMaW5lKSA9PiB7XG4gICAgICBzbWFsbGVyRmFjZXRzID0gdmVydGljYWxMaW5lLnNwbGl0RmFjZXRzKGZhY2V0cywgbWFyZ2luT2ZFcnJvcik7XG5cbiAgICAgIGZhY2V0cyA9IHNtYWxsZXJGYWNldHM7IC8vL1xuICAgIH0pO1xuXG4gICAgcmV0dXJuIHNtYWxsZXJGYWNldHM7XG4gIH1cblxuICBzdGF0aWMgZnJvbUZhY2V0KGZhY2V0KSB7XG4gICAgY29uc3QgZmFjZXROb3JtYWwgPSBmYWNldC5nZXROb3JtYWwoKSxcbiAgICAgICAgICBmYWNldFZlcnRpY2VzID0gZmFjZXQuZ2V0VmVydGljZXMoKSxcbiAgICAgICAgICBub3JtYWwgPSBmYWNldE5vcm1hbCwgLy8vXG4gICAgICAgICAgYXJiaXRyYXJ5Um90YXRpb25RdWF0ZXJuaW9uID0gY2FsY3VsYXRlQXJiaXRyYXJ5Um90YXRpb25RdWF0ZXJuaW9uKG5vcm1hbCksXG4gICAgICAgICAgcm90YXRpb25RdWF0ZXJuaW9uID0gYXJiaXRyYXJ5Um90YXRpb25RdWF0ZXJuaW9uLCAvLy9cbiAgICAgICAgICB2ZXJ0aWNlcyA9IHJvdGF0ZVZlcnRpY2VzKGZhY2V0VmVydGljZXMsIHJvdGF0aW9uUXVhdGVybmlvbiksXG4gICAgICAgICAgbWFza2luZ0VkZ2VzID0gY2FsY3VsYXRlTWFza2luZ0VkZ2VzKHZlcnRpY2VzKSxcbiAgICAgICAgICB2ZXJ0aWNhbExpbmVzID0gbWFza2luZ0VkZ2VzLm1hcCgobWFza2luZ0VkZ2UpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHZlcnRpY2FsTGluZSA9IFZlcnRpY2FsTGluZS5mcm9tTWFza2luZ0VkZ2UobWFza2luZ0VkZ2UpO1xuICAgICAgICAgICAgXG4gICAgICAgICAgICByZXR1cm4gdmVydGljYWxMaW5lO1xuICAgICAgICAgIH0pLFxuICAgICAgICAgIGZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uID0gY2FsY3VsYXRlRm9yd2FyZHNSb3RhdGlvblF1YXRlcm5pb24ocm90YXRpb25RdWF0ZXJuaW9uKSxcbiAgICAgICAgICBiYWNrd2FyZHNSb3RhdGlvblF1YXRlcm5pb24gPSBjYWxjdWxhdGVCYWNrd2FyZHNSb3RhdGlvblF1YXRlcm5pb24ocm90YXRpb25RdWF0ZXJuaW9uKSxcbiAgICAgICAgICBtYXNraW5nRmFjZXQgPSBuZXcgTWFza2luZ0ZhY2V0KG1hc2tpbmdFZGdlcywgdmVydGljYWxMaW5lcywgZm9yd2FyZHNSb3RhdGlvblF1YXRlcm5pb24sIGJhY2t3YXJkc1JvdGF0aW9uUXVhdGVybmlvbik7XG5cbiAgICByZXR1cm4gbWFza2luZ0ZhY2V0O1xuICB9XG59XG5cbmZ1bmN0aW9uIGNhbGN1bGF0ZU1hc2tpbmdFZGdlcyh2ZXJ0aWNlcykge1xuICBjb25zdCBtYXNraW5nRWRnZXMgPSB2ZXJ0aWNlcy5tYXAoKHZlcnRleCwgaW5kZXgpID0+IHtcbiAgICAgICAgICBjb25zdCBzdGFydEluZGV4ID0gaW5kZXgsXG4gICAgICAgICAgICAgICAgZW5kSW5kZXggPSAoc3RhcnRJbmRleCArIDEpICUgVkVSVElDRVNfTEVOR1RILFxuICAgICAgICAgICAgICAgIHN0YXJ0VmVydGV4ID0gdmVydGljZXNbc3RhcnRJbmRleF0sXG4gICAgICAgICAgICAgICAgZW5kVmVydGV4ID0gdmVydGljZXNbZW5kSW5kZXhdLFxuICAgICAgICAgICAgICAgIG1hc2tpbmdFZGdlID0gTWFza2luZ0VkZ2UuZnJvbVN0YXJ0VmVydGV4QW5kRW5kVmVydGV4KHN0YXJ0VmVydGV4LCBlbmRWZXJ0ZXgpO1xuXG4gICAgICAgICAgcmV0dXJuIG1hc2tpbmdFZGdlO1xuICAgICAgICB9KTtcblxuICByZXR1cm4gbWFza2luZ0VkZ2VzO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBub3JtYWxpc2UzIH0gZnJvbSBcIi4uL21hdGhzL3ZlY3RvclwiO1xuXG5leHBvcnQgZnVuY3Rpb24gaWRlbnRpdHkyKCkge1xuICByZXR1cm4gKFtcblxuICAgIDEsIDAsXG4gICAgMCwgMSxcblxuICBdKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlkZW50aXR5MygpIHtcbiAgcmV0dXJuIChbXG5cbiAgICAxLCAwLCAwLFxuICAgIDAsIDEsIDAsXG4gICAgMCwgMCwgMSxcblxuICBdKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlkZW50aXR5NCgpIHtcbiAgcmV0dXJuIChbXG5cbiAgICAxLCAwLCAwLCAwLFxuICAgIDAsIDEsIDAsIDAsXG4gICAgMCwgMCwgMSwgMCxcbiAgICAwLCAwLCAwLCAxLFxuXG4gIF0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gbXVsdGlwbHkyKG1hdHJpeEEsIG1hdHJpeEIpIHtcbiAgY29uc3QgWyBhMCwgYTEsIGEyLCBhMyBdID0gbWF0cml4QSxcbiAgICAgICAgWyBiMCwgYjEsIGIyLCBiMyBdID0gbWF0cml4QjtcblxuICByZXR1cm4gKFtcblxuICAgIGEwICogYjAgKyBhMiAqIGIxLFxuICAgIGExICogYjAgKyBhMyAqIGIxLFxuXG4gICAgYTAgKiBiMiArIGEyICogYjMsXG4gICAgYTEgKiBiMiArIGEzICogYjMsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtdWx0aXBseTMobWF0cml4QSwgbWF0cml4Qikge1xuICBjb25zdCBbIGEwLCBhMSwgYTIsIGEzLCBhNCwgYTUsIGE2LCBhNywgYTggXSA9IG1hdHJpeEEsXG4gICAgICAgIFsgYjAsIGIxLCBiMiwgYjMsIGI0LCBiNSwgYjYsIGI3LCBiOCBdID0gbWF0cml4QjtcblxuICByZXR1cm4gKFtcblxuICAgIGEwICogYjAgKyBhMyAqIGIxICsgYTYgKiBiMixcbiAgICBhMSAqIGIwICsgYTQgKiBiMSArIGE3ICogYjIsXG4gICAgYTIgKiBiMCArIGE1ICogYjEgKyBhOCAqIGIyLFxuXG4gICAgYTAgKiBiMyArIGEzICogYjQgKyBhNiAqIGI1LFxuICAgIGExICogYjMgKyBhNCAqIGI0ICsgYTcgKiBiNSxcbiAgICBhMiAqIGIzICsgYTUgKiBiNCArIGE4ICogYjUsXG5cbiAgICBhMCAqIGI2ICsgYTMgKiBiNyArIGE2ICogYjgsXG4gICAgYTEgKiBiNiArIGE0ICogYjcgKyBhNyAqIGI4LFxuICAgIGEyICogYjYgKyBhNSAqIGI3ICsgYTggKiBiOCxcblxuICBdKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG11bHRpcGx5NChtYXRyaXhBLCBtYXRyaXhCKSB7XG4gIGNvbnN0ICBbIGEwLCBhMSwgYTIsIGEzLCBhNCwgYTUsIGE2LCBhNywgYTgsIGE5LCBhMTAsIGExMSwgYTEyLCBhMTMsIGExNCwgYTE1IF0gPSBtYXRyaXhBLFxuICAgICAgICAgWyBiMCwgYjEsIGIyLCBiMywgYjQsIGI1LCBiNiwgYjcsIGI4LCBiOSwgYjEwLCBiMTEsIGIxMiwgYjEzLCBiMTQsIGIxNSBdID0gbWF0cml4QjtcblxuICByZXR1cm4gKFtcblxuICAgIGEwICogIGIwICsgIGE0ICogIGIxICsgIGE4ICogIGIyICsgYTEyICogIGIzLFxuICAgIGExICogIGIwICsgIGE1ICogIGIxICsgIGE5ICogIGIyICsgYTEzICogIGIzLFxuICAgIGEyICogIGIwICsgIGE2ICogIGIxICsgYTEwICogIGIyICsgYTE0ICogIGIzLFxuICAgIGEzICogIGIwICsgIGE3ICogIGIxICsgYTExICogIGIyICsgYTE1ICogIGIzLFxuXG4gICAgYTAgKiAgYjQgKyAgYTQgKiAgYjUgKyAgYTggKiAgYjYgKyBhMTIgKiAgYjcsXG4gICAgYTEgKiAgYjQgKyAgYTUgKiAgYjUgKyAgYTkgKiAgYjYgKyBhMTMgKiAgYjcsXG4gICAgYTIgKiAgYjQgKyAgYTYgKiAgYjUgKyBhMTAgKiAgYjYgKyBhMTQgKiAgYjcsXG4gICAgYTMgKiAgYjQgKyAgYTcgKiAgYjUgKyBhMTEgKiAgYjYgKyBhMTUgKiAgYjcsXG5cbiAgICBhMCAqICBiOCArICBhNCAqICBiOSArICBhOCAqIGIxMCArIGExMiAqIGIxMSxcbiAgICBhMSAqICBiOCArICBhNSAqICBiOSArICBhOSAqIGIxMCArIGExMyAqIGIxMSxcbiAgICBhMiAqICBiOCArICBhNiAqICBiOSArIGExMCAqIGIxMCArIGExNCAqIGIxMSxcbiAgICBhMyAqICBiOCArICBhNyAqICBiOSArIGExMSAqIGIxMCArIGExNSAqIGIxMSxcblxuICAgIGEwICogYjEyICsgIGE0ICogYjEzICsgIGE4ICogYjE0ICsgYTEyICogYjE1LFxuICAgIGExICogYjEyICsgIGE1ICogYjEzICsgIGE5ICogYjE0ICsgYTEzICogYjE1LFxuICAgIGEyICogYjEyICsgIGE2ICogYjEzICsgYTEwICogYjE0ICsgYTE0ICogYjE1LFxuICAgIGEzICogYjEyICsgIGE3ICogYjEzICsgYTExICogYjE0ICsgYTE1ICogYjE1LFxuXG4gIF0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZGV0ZXJtaW5hbnQyKG1hdHJpeCkge1xuICBjb25zdCBbIG0wLCBtMSwgbTIsIG0zIF0gPSBtYXRyaXg7XG5cbiAgcmV0dXJuICggbTAgKiBtMyAtIG0yICogbTEgKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRldGVybWluYW50MyhtYXRyaXgpIHtcbiAgY29uc3QgWyBtMCwgbTEsIG0yLCBtMywgbTQsIG01LCBtNiwgbTcsIG04IF0gPSBtYXRyaXgsXG5cbiAgICAgICAgYjAxID0gIG04ICogbTQgLSBtNSAqIG03LFxuICAgICAgICBiMTEgPSAtbTggKiBtMyArIG01ICogbTYsXG4gICAgICAgIGIyMSA9ICBtNyAqIG0zIC0gbTQgKiBtNjtcblxuICByZXR1cm4gKCBtMCAqIGIwMSArIG0xICogYjExICsgbTIgKiBiMjEgKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRldGVybWluYW50NChtYXRyaXgpIHtcbiAgY29uc3QgWyBtMCwgbTEsIG0yLCBtMywgbTQsIG01LCBtNiwgbTcsIG04LCBtOSwgbTEwLCBtMTEsIG0xMiwgbTEzLCBtMTQsIG0xNSBdID0gbWF0cml4LFxuXG4gICAgICAgIGIwMCA9IG0wICogbTUgLSBtMSAqIG00LFxuICAgICAgICBiMDEgPSBtMCAqIG02IC0gbTIgKiBtNCxcbiAgICAgICAgYjAyID0gbTAgKiBtNyAtIG0zICogbTQsXG4gICAgICAgIGIwMyA9IG0xICogbTYgLSBtMiAqIG01LFxuICAgICAgICBiMDQgPSBtMSAqIG03IC0gbTMgKiBtNSxcbiAgICAgICAgYjA1ID0gbTIgKiBtNyAtIG0zICogbTYsXG4gICAgICAgIGIwNiA9IG04ICogbTEzIC0gbTkgKiBtMTIsXG4gICAgICAgIGIwNyA9IG04ICogbTE0IC0gbTEwICogbTEyLFxuICAgICAgICBiMDggPSBtOCAqIG0xNSAtIG0xMSAqIG0xMixcbiAgICAgICAgYjA5ID0gbTkgKiBtMTQgLSBtMTAgKiBtMTMsXG4gICAgICAgIGIxMCA9IG05ICogbTE1IC0gbTExICogbTEzLFxuICAgICAgICBiMTEgPSBtMTAgKiBtMTUgLSBtMTEgKiBtMTQ7XG5cbiAgcmV0dXJuICggYjAwICogYjExIC0gYjAxICogYjEwICsgYjAyICogYjA5ICsgYjAzICogYjA4IC0gYjA0ICogYjA3ICsgYjA1ICogYjA2ICk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB0cmFuc3Bvc2UyKG1hdHJpeCkge1xuICBjb25zdCBbIG0wLCBtMSwgbTIsIG0zIF0gPSBtYXRyaXg7XG5cbiAgcmV0dXJuIChbXG5cbiAgICBtMCwgbTIsXG4gICAgbTEsIG0zLFxuXG4gIF0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdHJhbnNwb3NlMyhtYXRyaXgpIHtcbiAgY29uc3QgWyBtMCwgbTEsIG0yLCBtMywgbTQsIG01LCBtNiwgbTcsIG04IF0gPSBtYXRyaXg7XG5cbiAgcmV0dXJuIChbXG5cbiAgICBtMCwgbTMsIG02LFxuICAgIG0xLCBtNCwgbTcsXG4gICAgbTIsIG01LCBtOCxcblxuICBdKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRyYW5zcG9zZTQobWF0cml4KSB7XG4gIGNvbnN0IFsgbTAsIG0xLCBtMiwgbTMsIG00LCBtNSwgbTYsIG03LCBtOCwgbTksIG0xMCwgbTExLCBtMTIsIG0xMywgbTE0LCBtMTUgXSA9IG1hdHJpeDtcblxuICByZXR1cm4gKFtcblxuICAgIG0wLCBtNCwgbTgsIG0xMixcbiAgICBtMSwgbTUsIG05LCBtMTMsXG4gICAgbTIsIG02LCBtMTAsIG0xNCxcbiAgICBtMywgbTcsIG0xMSwgbTE1LFxuXG4gIF0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaW52ZXJ0MihtYXRyaXgpIHtcbiAgY29uc3QgWyBtMCwgbTEsIG0yLCBtMyBdID0gbWF0cml4LFxuXG4gICAgICAgIGRldGVybWluYW50ID0gZGV0ZXJtaW5hbnQyKG1hdHJpeCk7XG5cbiAgcmV0dXJuIChbXG5cbiAgICArbTMgLyBkZXRlcm1pbmFudCwgLW0xIC8gZGV0ZXJtaW5hbnQsXG4gICAgLW0yIC8gZGV0ZXJtaW5hbnQsICttMCAvIGRldGVybWluYW50LFxuXG4gIF0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaW52ZXJ0MyhtYXRyaXgpIHtcbiAgY29uc3QgWyBtMCwgbTEsIG0yLCBtMywgbTQsIG01LCBtNiwgbTcsIG04IF0gPSBtYXRyaXgsXG5cbiAgICAgICAgZGV0ZXJtaW5hbnQgPSBkZXRlcm1pbmFudDMobWF0cml4KSxcblxuICAgICAgICBiMDEgPSAgbTggKiBtNCAtIG01ICogbTcsXG4gICAgICAgIGIxMSA9IC1tOCAqIG0zICsgbTUgKiBtNixcbiAgICAgICAgYjIxID0gIG03ICogbTMgLSBtNCAqIG02O1xuXG4gIHJldHVybiAoW1xuXG4gICAgYjAxIC8gZGV0ZXJtaW5hbnQsICgtbTggKiBtMSArIG0yICogbTcpIC8gZGV0ZXJtaW5hbnQsICggbTUgKiBtMSAtIG0yICogbTQpIC8gZGV0ZXJtaW5hbnQsXG4gICAgYjExIC8gZGV0ZXJtaW5hbnQsICggbTggKiBtMCAtIG0yICogbTYpIC8gZGV0ZXJtaW5hbnQsICgtbTUgKiBtMCArIG0yICogbTMpIC8gZGV0ZXJtaW5hbnQsXG4gICAgYjIxIC8gZGV0ZXJtaW5hbnQsICgtbTcgKiBtMCArIG0xICogbTYpIC8gZGV0ZXJtaW5hbnQsICggbTQgKiBtMCAtIG0xICogbTMpIC8gZGV0ZXJtaW5hbnQsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpbnZlcnQ0KG1hdHJpeCkge1xuICBjb25zdCBbIG0wLCBtMSwgbTIsIG0zLCBtNCwgbTUsIG02LCBtNywgbTgsIG05LCBtMTAsIG0xMSwgbTEyLCBtMTMsIG0xNCwgbTE1IF0gPSBtYXRyaXgsXG5cbiAgICAgICAgZGV0ZXJtaW5hbnQgPSBkZXRlcm1pbmFudDQobWF0cml4KSxcblxuICAgICAgICBiMDAgPSBtMCAqIG01IC0gbTEgKiBtNCxcbiAgICAgICAgYjAxID0gbTAgKiBtNiAtIG0yICogbTQsXG4gICAgICAgIGIwMiA9IG0wICogbTcgLSBtMyAqIG00LFxuICAgICAgICBiMDMgPSBtMSAqIG02IC0gbTIgKiBtNSxcbiAgICAgICAgYjA0ID0gbTEgKiBtNyAtIG0zICogbTUsXG4gICAgICAgIGIwNSA9IG0yICogbTcgLSBtMyAqIG02LFxuICAgICAgICBiMDYgPSBtOCAqIG0xMyAtIG05ICogbTEyLFxuICAgICAgICBiMDcgPSBtOCAqIG0xNCAtIG0xMCAqIG0xMixcbiAgICAgICAgYjA4ID0gbTggKiBtMTUgLSBtMTEgKiBtMTIsXG4gICAgICAgIGIwOSA9IG05ICogbTE0IC0gbTEwICogbTEzLFxuICAgICAgICBiMTAgPSBtOSAqIG0xNSAtIG0xMSAqIG0xMyxcbiAgICAgICAgYjExID0gbTEwICogbTE1IC0gbTExICogbTE0O1xuXG4gIHJldHVybiAoW1xuXG4gICAgKG01ICogYjExIC0gbTYgKiBiMTAgKyBtNyAqIGIwOSkgLyBkZXRlcm1pbmFudCwgKG0yICogYjEwIC0gbTEgKiBiMTEgLSBtMyAqIGIwOSkgLyBkZXRlcm1pbmFudCwgKG0xMyAqIGIwNSAtIG0xNCAqIGIwNCArIG0xNSAqIGIwMykgLyBkZXRlcm1pbmFudCwgKG0xMCAqIGIwNCAtIG05ICogYjA1IC0gbTExICogYjAzKSAvIGRldGVybWluYW50LFxuICAgIChtNiAqIGIwOCAtIG00ICogYjExIC0gbTcgKiBiMDcpIC8gZGV0ZXJtaW5hbnQsIChtMCAqIGIxMSAtIG0yICogYjA4ICsgbTMgKiBiMDcpIC8gZGV0ZXJtaW5hbnQsIChtMTQgKiBiMDIgLSBtMTIgKiBiMDUgLSBtMTUgKiBiMDEpIC8gZGV0ZXJtaW5hbnQsIChtOCAqIGIwNSAtIG0xMCAqIGIwMiArIG0xMSAqIGIwMSkgLyBkZXRlcm1pbmFudCxcbiAgICAobTQgKiBiMTAgLSBtNSAqIGIwOCArIG03ICogYjA2KSAvIGRldGVybWluYW50LCAobTEgKiBiMDggLSBtMCAqIGIxMCAtIG0zICogYjA2KSAvIGRldGVybWluYW50LCAobTEyICogYjA0IC0gbTEzICogYjAyICsgbTE1ICogYjAwKSAvIGRldGVybWluYW50LCAobTkgKiBiMDIgLSBtOCAqIGIwNCAtIG0xMSAqIGIwMCkgLyBkZXRlcm1pbmFudCxcbiAgICAobTUgKiBiMDcgLSBtNCAqIGIwOSAtIG02ICogYjA2KSAvIGRldGVybWluYW50LCAobTAgKiBiMDkgLSBtMSAqIGIwNyArIG0yICogYjA2KSAvIGRldGVybWluYW50LCAobTEzICogYjAxIC0gbTEyICogYjAzIC0gbTE0ICogYjAwKSAvIGRldGVybWluYW50LCAobTggKiBiMDMgLSBtOSAqIGIwMSArIG0xMCAqIGIwMCkgLyBkZXRlcm1pbmFudCxcblxuICBdKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNjYWxlNChtYXRyaXgsIHZlY3Rvcikge1xuICBjb25zdCBbIHgsIHksIHogXSA9IHZlY3RvcixcblxuICAgICAgICBbIG0wLCBtMSwgbTIsIG0zLCBtNCwgbTUsIG02LCBtNywgbTgsIG05LCBtMTAsIG0xMSwgbTEyLCBtMTMsIG0xNCwgbTE1IF0gPSBtYXRyaXg7XG5cbiAgcmV0dXJuIChbXG5cbiAgICBtMCAqIHgsIG0xICogeCwgbTIgKiB4LCBtMyAqIHgsXG4gICAgbTQgKiB5LCBtNSAqIHksIG02ICogeSwgbTcgKiB5LFxuICAgIG04ICogeiwgbTkgKiB6LCBtMTAgKiB6LCBtMTEgKiB6LFxuICAgIG0xMiAqIDEsIG0xMyAqIDEsIG0xNCAqIDEsIG0xNSAqIDEsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByb3RhdGU0KG1hdHJpeCwgYW5nbGUsIHZlY3Rvcikge1xuICBjb25zdCBbIHgsIHksIHogXSA9IG5vcm1hbGlzZTModmVjdG9yKSxcblxuICAgICAgICBbIG0wLCBtMSwgbTIsIG0zLCBtNCwgbTUsIG02LCBtNywgbTgsIG05LCBtMTAsIG0xMSwgbTEyLCBtMTMsIG0xNCwgbTE1IF0gPSBtYXRyaXgsXG5cbiAgICAgICAgcyA9IE1hdGguc2luKGFuZ2xlKSxcbiAgICAgICAgYyA9IE1hdGguY29zKGFuZ2xlKSxcbiAgICAgICAgdCA9IDEgLSBjLFxuXG4gICAgICAgIGIwMCA9IHggKiB4ICogdCArIGMsXG4gICAgICAgIGIwMSA9IHkgKiB4ICogdCArIHogKiBzLFxuICAgICAgICBiMDIgPSB6ICogeCAqIHQgLSB5ICogcyxcbiAgICAgICAgYjEwID0geCAqIHkgKiB0IC0geiAqIHMsXG4gICAgICAgIGIxMSA9IHkgKiB5ICogdCArIGMsXG4gICAgICAgIGIxMiA9IHogKiB5ICogdCArIHggKiBzLFxuICAgICAgICBiMjAgPSB4ICogeiAqIHQgKyB5ICogcyxcbiAgICAgICAgYjIxID0geSAqIHogKiB0IC0geCAqIHMsXG4gICAgICAgIGIyMiA9IHogKiB6ICogdCArIGM7XG5cbiAgcmV0dXJuIChbXG5cbiAgICBtMCAqIGIwMCArIG00ICogYjAxICsgbTggKiBiMDIsIG0xICogYjAwICsgbTUgKiBiMDEgKyBtOSAqIGIwMiwgbTIgKiBiMDAgKyBtNiAqIGIwMSArIG0xMCAqIGIwMiwgbTMgKiBiMDAgKyBtNyAqIGIwMSArIG0xMSAqIGIwMixcbiAgICBtMCAqIGIxMCArIG00ICogYjExICsgbTggKiBiMTIsIG0xICogYjEwICsgbTUgKiBiMTEgKyBtOSAqIGIxMiwgbTIgKiBiMTAgKyBtNiAqIGIxMSArIG0xMCAqIGIxMiwgbTMgKiBiMTAgKyBtNyAqIGIxMSArIG0xMSAqIGIxMixcbiAgICBtMCAqIGIyMCArIG00ICogYjIxICsgbTggKiBiMjIsIG0xICogYjIwICsgbTUgKiBiMjEgKyBtOSAqIGIyMiwgbTIgKiBiMjAgKyBtNiAqIGIyMSArIG0xMCAqIGIyMiwgbTMgKiBiMjAgKyBtNyAqIGIyMSArIG0xMSAqIGIyMixcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtMTIsICAgICAgICAgICAgICAgICAgICAgICAgICAgIG0xMywgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG0xNCwgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG0xNSxcblxuICBdKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHRyYW5zbGF0ZTQobWF0cml4LCB2ZWN0b3IpIHtcbiAgY29uc3QgWyB4LCB5LCB6IF0gPSB2ZWN0b3IsXG5cbiAgICAgICAgWyBtMCwgbTEsIG0yLCBtMywgbTQsIG01LCBtNiwgbTcsIG04LCBtOSwgbTEwLCBtMTEsIG0xMiwgbTEzLCBtMTQsIG0xNSBdID0gbWF0cml4O1xuXG4gIHJldHVybiAoW1xuXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG0wLCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbTEsICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbTIsICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbTMsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG00LCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbTUsICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbTYsICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbTcsXG4gICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIG04LCAgICAgICAgICAgICAgICAgICAgICAgICAgICAgbTksICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtMTAsICAgICAgICAgICAgICAgICAgICAgICAgICAgICBtMTEsXG4gICAgbTAgKiB4ICsgbTQgKiB5ICsgbTggKiB6ICsgbTEyLCBtMSAqIHggKyBtNSAqIHkgKyBtOSAqIHogKyBtMTMsIG0yICogeCArIG02ICogeSArIG0xMCAqIHogKyBtMTQsIG0zICogeCArIG03ICogeSArIG0xMSAqIHogKyBtMTUsXG5cbiAgXSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwZXJzcGVjdGl2ZTQoZmllbGRPZlZpZXcsIGFzcGVjdFJhdGlvLCB6TmVhciwgekZhcikge1xuICBjb25zdCBmID0gMSAvIE1hdGgudGFuKGZpZWxkT2ZWaWV3IC8gMiksXG4gICAgICAgIG5mID0gMSAvICh6TmVhciAtIHpGYXIpO1xuXG4gIHJldHVybiAoW1xuXG4gICAgZiAvIGFzcGVjdFJhdGlvLCAwLCAwLCAgICAgICAgICAgICAgICAgICAgICAgMCxcbiAgICAwLCAgICAgICAgICAgICAgIGYsIDAsICAgICAgICAgICAgICAgICAgICAgICAwLFxuICAgIDAsICAgICAgICAgICAgICAgMCwgKHpGYXIgKyB6TmVhcikgKiBuZiwgICAgLTEsXG4gICAgMCwgICAgICAgICAgICAgICAwLCAoMiAqIHpGYXIgKiB6TmVhcikgKiBuZiwgMCxcblxuICBdKTtcbn1cblxuZXhwb3J0IGRlZmF1bHQge1xuICBpZGVudGl0eTIsXG4gIGlkZW50aXR5MyxcbiAgaWRlbnRpdHk0LFxuICBtdWx0aXBseTIsXG4gIG11bHRpcGx5MyxcbiAgbXVsdGlwbHk0LFxuICBkZXRlcm1pbmFudDIsXG4gIGRldGVybWluYW50MyxcbiAgZGV0ZXJtaW5hbnQ0LFxuICB0cmFuc3Bvc2UyLFxuICB0cmFuc3Bvc2UzLFxuICB0cmFuc3Bvc2U0LFxuICBpbnZlcnQyLFxuICBpbnZlcnQzLFxuICBpbnZlcnQ0LFxuICBzY2FsZTQsXG4gIHJvdGF0ZTQsXG4gIHRyYW5zbGF0ZTQsXG4gIHBlcnNwZWN0aXZlNFxufTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgc2NhbGUzIH0gZnJvbSBcIi4uL21hdGhzL3ZlY3RvclwiO1xuaW1wb3J0IHsgZmlyc3QsIHNlY29uZCwgdGhpcmQgfSBmcm9tIFwiLi4vdXRpbGl0aWVzL2FycmF5XCI7XG5pbXBvcnQgeyBERUdSRUVTX1RPX1JBRElBTlNfTVVMVElQTElFUiB9IGZyb20gXCIuLi9jb25zdGFudHNcIjtcbmltcG9ydCB7IGlkZW50aXR5NCwgc2NhbGU0LCBpbnZlcnQ0LCByb3RhdGU0LCB0cmFuc2xhdGU0LCB0cmFuc3Bvc2U0LCBwZXJzcGVjdGl2ZTQgfSBmcm9tIFwiLi4vbWF0aHMvbWF0cml4XCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBzY2FsZU1hdHJpeEZyb21TY2FsZShzY2FsZSkge1xuICBsZXQgc2NhbGVNYXRyaXggPSBpZGVudGl0eTQoKTtcblxuICBzY2FsZU1hdHJpeCA9IHNjYWxlNChzY2FsZU1hdHJpeCwgc2NhbGUpO1xuXG4gIHJldHVybiBzY2FsZU1hdHJpeDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIG9mZnNldHNNYXRyaXhGcm9tT2Zmc2V0cyhvZmZzZXRzKSB7XG4gIGxldCBvZmZzZXRzTWF0cml4ID0gaWRlbnRpdHk0KCk7IC8vL1xuXG4gIG9mZnNldHNNYXRyaXggPSB0cmFuc2xhdGU0KG9mZnNldHNNYXRyaXgsIG9mZnNldHMpO1xuXG4gIHJldHVybiBvZmZzZXRzTWF0cml4O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcG9zaXRpb25NYXRyaXhGcm9tTm90aGluZygpIHtcbiAgbGV0IHBvc2l0aW9uTWF0cml4ID0gaWRlbnRpdHk0KCk7IC8vL1xuXG4gIHJldHVybiBwb3NpdGlvbk1hdHJpeDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBvc2l0aW9uTWF0cml4RnJvbURpc3RhbmNlKGRpc3RhbmNlKSB7XG4gIGxldCBwb3NpdGlvbk1hdHJpeCA9IGlkZW50aXR5NCgpOyAvLy9cblxuICBjb25zdCB4ID0gMCxcbiAgICAgICAgeSA9IDAsXG4gICAgICAgIHogPSAtZGlzdGFuY2U7XG5cbiAgcG9zaXRpb25NYXRyaXggPSB0cmFuc2xhdGU0KHBvc2l0aW9uTWF0cml4LCBbIHgsIHksIHogXSk7XG5cbiAgcmV0dXJuIHBvc2l0aW9uTWF0cml4O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcG9zaXRpb25NYXRyaXhGcm9tUG9zaXRpb24ocG9zaXRpb24pIHtcbiAgbGV0IHBvc2l0aW9uTWF0cml4ID0gaWRlbnRpdHk0KCk7IC8vL1xuXG4gIHBvc2l0aW9uTWF0cml4ID0gdHJhbnNsYXRlNChwb3NpdGlvbk1hdHJpeCwgcG9zaXRpb24pO1xuXG4gIHJldHVybiBwb3NpdGlvbk1hdHJpeDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJvdGF0aW9uc01hdHJpeEZyb21BbmdsZXMoYW5nbGVzLCByZXZlcnNlT3JkZXIgPSBmYWxzZSkge1xuICBsZXQgcm90YXRpb25zTWF0cml4ID0gaWRlbnRpdHk0KCk7IC8vL1xuXG4gIGNvbnN0IGZpcnN0QW5nbGUgPSBmaXJzdChhbmdsZXMpLFxuICAgICAgICBzZWNvbmRBbmdsZSA9IHNlY29uZChhbmdsZXMpLFxuICAgICAgICB0aGlyZEFuZ2xlID0gdGhpcmQoYW5nbGVzKSxcbiAgICAgICAgeEFuZ2xlID0gZmlyc3RBbmdsZSwgIC8vLy9cbiAgICAgICAgeUFuZ2xlID0gc2Vjb25kQW5nbGUsIC8vL1xuICAgICAgICB6QW5nbGUgPSB0aGlyZEFuZ2xlLCAgLy8vXG4gICAgICAgIHhBeGlzID0gWyAxLCAwLCAwIF0sXG4gICAgICAgIHlBeGlzID0gWyAwLCAxLCAwIF0sXG4gICAgICAgIHpBeGlzID0gWyAwLCAwLCAxIF07XG5cbiAgaWYgKHJldmVyc2VPcmRlcikge1xuICAgIHJvdGF0aW9uc01hdHJpeCA9IHJvdGF0ZTQocm90YXRpb25zTWF0cml4LCB6QW5nbGUsIHpBeGlzKTtcbiAgICByb3RhdGlvbnNNYXRyaXggPSByb3RhdGU0KHJvdGF0aW9uc01hdHJpeCwgeUFuZ2xlLCB5QXhpcyk7XG4gICAgcm90YXRpb25zTWF0cml4ID0gcm90YXRlNChyb3RhdGlvbnNNYXRyaXgsIHhBbmdsZSwgeEF4aXMpO1xuICB9IGVsc2Uge1xuICAgIHJvdGF0aW9uc01hdHJpeCA9IHJvdGF0ZTQocm90YXRpb25zTWF0cml4LCB4QW5nbGUsIHhBeGlzKTtcbiAgICByb3RhdGlvbnNNYXRyaXggPSByb3RhdGU0KHJvdGF0aW9uc01hdHJpeCwgeUFuZ2xlLCB5QXhpcyk7XG4gICAgcm90YXRpb25zTWF0cml4ID0gcm90YXRlNChyb3RhdGlvbnNNYXRyaXgsIHpBbmdsZSwgekF4aXMpO1xuICB9XG5cbiAgcmV0dXJuIHJvdGF0aW9uc01hdHJpeDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJvdGF0aW9uc01hdHJpeEZyb21Sb3RhdGlvbnMocm90YXRpb25zKSB7XG4gIGNvbnN0IHNjYWxhciA9IERFR1JFRVNfVE9fUkFESUFOU19NVUxUSVBMSUVSLCAvLy9cbiAgICAgICAgYW5nbGVzID0gc2NhbGUzKHJvdGF0aW9ucywgc2NhbGFyKSxcbiAgICAgICAgcm90YXRpb25zTWF0cml4ID0gcm90YXRpb25zTWF0cml4RnJvbUFuZ2xlcyhhbmdsZXMpO1xuXG4gIHJldHVybiByb3RhdGlvbnNNYXRyaXg7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBub3JtYWxzTWF0cml4RnJvbVJvdGF0aW9uc01hdHJpeChyb3RhdGlvbnNNYXRyaXgpIHtcbiAgbGV0IG5vcm1hbHNNYXRyaXggPSBpbnZlcnQ0KHJvdGF0aW9uc01hdHJpeCk7IC8vL1xuXG4gIG5vcm1hbHNNYXRyaXggPSB0cmFuc3Bvc2U0KG5vcm1hbHNNYXRyaXgpO1xuXG4gIHJldHVybiBub3JtYWxzTWF0cml4O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcHJvamVjdGlvbk1hdHJpeEZyb21DYW1lcmFBbmRDYW52YXMoY2FtZXJhLCBjYW52YXMpIHtcbiAgY29uc3QgekZhciA9IGNhbWVyYS5nZXRaRmFyKCksXG4gICAgICAgIHpOZWFyID0gY2FtZXJhLmdldFpOZWFyKCksXG4gICAgICAgIHdpZHRoID0gY2FudmFzLmdldFdpZHRoKCksXG4gICAgICAgIGhlaWdodCA9IGNhbnZhcy5nZXRIZWlnaHQoKSxcbiAgICAgICAgZmllbGRPZlZpZXcgPSBjYW1lcmEuZ2V0RmllbGRPZlZpZXcoKSxcbiAgICAgICAgYXNwZWN0UmF0aW8gPSAoIHdpZHRoIC8gaGVpZ2h0ICksXG4gICAgICAgIHByb2plY3Rpb25NYXRyaXggPSBwZXJzcGVjdGl2ZTQoZmllbGRPZlZpZXcsIGFzcGVjdFJhdGlvLCB6TmVhciwgekZhcik7XG5cbiAgcmV0dXJuIHByb2plY3Rpb25NYXRyaXg7XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IG11bHRpcGx5NCB9IGZyb20gXCIuLi9tYXRocy9tYXRyaXhcIjtcbmltcG9ydCB7IHRyYW5zZm9ybTQgfSBmcm9tIFwiLi4vbWF0aHMvdmVjdG9yXCI7XG5pbXBvcnQgeyBzY2FsZU1hdHJpeEZyb21TY2FsZSwgcG9zaXRpb25NYXRyaXhGcm9tUG9zaXRpb24sIHJvdGF0aW9uc01hdHJpeEZyb21Sb3RhdGlvbnMgfSBmcm9tIFwiLi4vdXRpbGl0aWVzL21hdHJpeFwiO1xuXG5leHBvcnQgZnVuY3Rpb24gY29tcG9zZVRyYW5zZm9ybShzY2FsZSwgcG9zaXRpb24sIHJvdGF0aW9ucykge1xuICBsZXQgbWF0cml4ID0gbnVsbDtcblxuICBpZiAoc2NhbGUgIT09IG51bGwpIHtcbiAgICBjb25zdCBzY2FsZU1hdHJpeCA9IHNjYWxlTWF0cml4RnJvbVNjYWxlKHNjYWxlKTtcblxuICAgIG1hdHJpeCA9IChtYXRyaXggPT09IG51bGwpID9cbiAgICAgICAgICAgICAgIHNjYWxlTWF0cml4IDpcbiAgICAgICAgICAgICAgICAgbXVsdGlwbHk0KHNjYWxlTWF0cml4LCBtYXRyaXgpO1xuICB9XG5cbiAgaWYgKHJvdGF0aW9ucyAhPT0gbnVsbCkge1xuICAgIGNvbnN0IHJvdGF0aW9uc01hdHJpeCA9IHJvdGF0aW9uc01hdHJpeEZyb21Sb3RhdGlvbnMocm90YXRpb25zKTtcblxuICAgIG1hdHJpeCA9IChtYXRyaXggPT09IG51bGwpID9cbiAgICAgICAgICAgICAgIHJvdGF0aW9uc01hdHJpeCA6XG4gICAgICAgICAgICAgICAgIG11bHRpcGx5NChyb3RhdGlvbnNNYXRyaXgsIG1hdHJpeCk7XG5cbiAgfVxuXG4gIGlmIChwb3NpdGlvbiAhPT0gbnVsbCkge1xuICAgIGNvbnN0IHBvc2l0aW9uTWF0cml4ID0gcG9zaXRpb25NYXRyaXhGcm9tUG9zaXRpb24ocG9zaXRpb24pO1xuXG4gICAgbWF0cml4ID0gKG1hdHJpeCA9PT0gbnVsbCkgP1xuICAgICAgICAgICAgICAgIHBvc2l0aW9uTWF0cml4IDpcbiAgICAgICAgICAgICAgICAgIG11bHRpcGx5NChwb3NpdGlvbk1hdHJpeCwgbWF0cml4KTtcbiAgfVxuXG4gIGNvbnN0IHRyYW5zZm9ybSA9IChtYXRyaXggPT09IG51bGwpID9cbiAgICAgICAgICAgICAgICAgICAgICAodmVjdG9yKSA9PiB2ZWN0b3IgOlxuICAgICAgICAgICAgICAgICAgICAgICAgKHZlY3RvcikgPT4gdHJhbnNmb3JtNChbIC4uLnZlY3RvciwgMSBdLCBtYXRyaXgpLnNsaWNlKDAsIDMpO1xuXG4gIHJldHVybiB0cmFuc2Zvcm07XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBFbGVtZW50IGZyb20gXCIuLi9lbGVtZW50XCI7XG5pbXBvcnQgTWFza2luZ0ZhY2V0IGZyb20gXCIuLi9wcmltaXRpdmUvbWFza2luZ0ZhY2V0XCI7XG5cbmltcG9ydCB7IGFkZCB9IGZyb20gXCIuLi91dGlsaXRpZXMvYXJyYXlcIjtcbmltcG9ydCB7Y29tcG9zZVRyYW5zZm9ybX0gZnJvbSBcIi4uL3V0aWxpdGllcy90cmFuc2Zvcm1cIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTWFzayBleHRlbmRzIEVsZW1lbnQge1xuICBjb25zdHJ1Y3RvcihyZWZlcmVuY2UsIHRyYW5zZm9ybSkge1xuICAgIHN1cGVyKCk7XG5cbiAgICB0aGlzLnJlZmVyZW5jZSA9IHJlZmVyZW5jZTtcbiAgICB0aGlzLnRyYW5zZm9ybSA9IHRyYW5zZm9ybTtcbiAgfVxuXG4gIGdldFJlZmVyZW5jZSgpIHtcbiAgICByZXR1cm4gdGhpcy5yZWZlcmVuY2U7XG4gIH1cblxuICBnZXRUcmFuc2Zvcm0oKSB7XG4gICAgcmV0dXJuIHRoaXMudHJhbnNmb3JtO1xuICB9XG5cbiAgcmV0cmlldmVNYXNraW5nRmFjZXRzKCkge1xuICAgIGNvbnN0IGNoaWxkRWxlbWVudHMgPSB0aGlzLmdldENoaWxkRWxlbWVudHMoKSxcbiAgICAgICAgICBmYWNldHMgPSByZXRyaWV2ZUZhY2V0cyhjaGlsZEVsZW1lbnRzKSxcbiAgICAgICAgICBtYXNraW5nRmFjZXRzID0gZmFjZXRzLm1hcCgoZmFjZXQpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IG1hc2tpbmdGYWNldCA9IE1hc2tpbmdGYWNldC5mcm9tRmFjZXQoZmFjZXQpO1xuICAgICAgICAgICAgXG4gICAgICAgICAgICByZXR1cm4gbWFza2luZ0ZhY2V0O1xuICAgICAgICAgIH0pO1xuICAgIFxuICAgIHJldHVybiBtYXNraW5nRmFjZXRzOyAgICAgICAgICBcbiAgfVxuXG4gIG1hc2tFbGVtZW50KGVsZW1lbnQsIG1hcmdpbk9mRXJyb3IpIHtcbiAgICBjb25zdCBtYXNraW5nRmFjZXRzID0gdGhpcy5yZXRyaWV2ZU1hc2tpbmdGYWNldHMoKSxcbiAgICAgICAgICBjaGlsZEVsZW1lbnRzID0gZWxlbWVudC5nZXRDaGlsZEVsZW1lbnRzKCk7XG5cbiAgICBtYXNrRWxlbWVudChlbGVtZW50LCBtYXNraW5nRmFjZXRzLCBtYXJnaW5PZkVycm9yKTtcblxuICAgIGNoaWxkRWxlbWVudHMuZm9yRWFjaCgoY2hpbGRFbGVtZW50KSA9PiB7XG4gICAgICBtYXNrRWxlbWVudChjaGlsZEVsZW1lbnQsIG1hc2tpbmdGYWNldHMsIG1hcmdpbk9mRXJyb3IpO1xuICAgIH0pO1xuICB9XG5cbiAgYXBwbHlUcmFuc2Zvcm0odHJhbnNmb3JtKSB7XG4gICAgY29uc3QgY2hpbGRFbGVtZW50cyA9IHRoaXMuZ2V0Q2hpbGRFbGVtZW50cygpO1xuXG4gICAgY2hpbGRFbGVtZW50cy5mb3JFYWNoKChjaGlsZEVsZW1lbnQpID0+IHtcbiAgICAgIGNoaWxkRWxlbWVudC5hcHBseVRyYW5zZm9ybSh0cmFuc2Zvcm0pO1xuICAgIH0pO1xuICB9XG5cbiAgY3JlYXRlRmFjZXRzKG1hcmdpbk9mRXJyb3IpIHtcbiAgICBjb25zdCBjaGlsZEVsZW1lbnRzID0gdGhpcy5nZXRDaGlsZEVsZW1lbnRzKCk7XG5cbiAgICBjaGlsZEVsZW1lbnRzLmZvckVhY2goKGNoaWxkRWxlbWVudCkgPT4ge1xuICAgICAgY2hpbGRFbGVtZW50LmNyZWF0ZUZhY2V0cyhtYXJnaW5PZkVycm9yKTtcbiAgICB9KTtcbiAgfVxuXG4gIG1hc2tGYWNldHMobWFza3MsIG1hcmdpbk9mRXJyb3IpIHtcbiAgICBjb25zdCBjaGlsZEVsZW1lbnRzID0gdGhpcy5nZXRDaGlsZEVsZW1lbnRzKCk7XG5cbiAgICBjaGlsZEVsZW1lbnRzLmZvckVhY2goKGNoaWxkRWxlbWVudCkgPT4ge1xuICAgICAgY2hpbGRFbGVtZW50Lm1hc2tGYWNldHMobWFza3MsIG1hcmdpbk9mRXJyb3IpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5hcHBseVRyYW5zZm9ybSh0aGlzLnRyYW5zZm9ybSk7ICAvLy9cbiAgfVxuXG4gIGFkZEZhY2V0cyhjb2xvdXJSZW5kZXJlciwgdGV4dHVyZVJlbmRlcmVyKSB7fVxuXG4gIHN0YXRpYyBmcm9tUHJvcGVydGllcyhwcm9wZXJ0aWVzKSB7XG4gICAgY29uc3QgeyByZWZlcmVuY2UsIHNjYWxlID0gbnVsbCwgcG9zaXRpb24gPSBudWxsLCByb3RhdGlvbnMgPSBudWxsIH0gPSBwcm9wZXJ0aWVzLFxuICAgICAgICAgIHRyYW5zZm9ybSA9IGNvbXBvc2VUcmFuc2Zvcm0oc2NhbGUsIHBvc2l0aW9uLCByb3RhdGlvbnMpLFxuICAgICAgICAgIG1hc2sgPSBFbGVtZW50LmZyb21Qcm9wZXJ0aWVzKE1hc2ssIHByb3BlcnRpZXMsIHJlZmVyZW5jZSwgdHJhbnNmb3JtKTtcblxuICAgIHJldHVybiBtYXNrO1xuICB9XG59XG5cbmZ1bmN0aW9uIHJldHJpZXZlRmFjZXRzKGNoaWxkRWxlbWVudHMsIGZhY2V0cyA9IFtdKSB7XG4gIGNoaWxkRWxlbWVudHMuZm9yRWFjaCgoY2hpbGRFbGVtZW50KSA9PiB7XG4gICAgY29uc3QgZWxlbWVudCA9IGNoaWxkRWxlbWVudCwgLy8vXG4gICAgICAgICAgZWxlbWVudEZhY2V0cyA9IGVsZW1lbnQuZ2V0RmFjZXRzKCksXG4gICAgICAgICAgY2hpbGRFbGVtZW50cyA9IGVsZW1lbnQuZ2V0Q2hpbGRFbGVtZW50cygpO1xuXG4gICAgYWRkKGZhY2V0cywgZWxlbWVudEZhY2V0cyk7XG5cbiAgICByZXRyaWV2ZUZhY2V0cyhjaGlsZEVsZW1lbnRzLCBmYWNldHMpO1xuICB9KTtcblxuICByZXR1cm4gZmFjZXRzO1xufVxuXG5mdW5jdGlvbiBtYXNrRWxlbWVudChlbGVtZW50LCBtYXNraW5nRmFjZXRzLCBtYXJnaW5PZkVycm9yKSB7XG4gIGxldCBmYWNldHMgPSBlbGVtZW50LmdldEZhY2V0cygpO1xuXG4gIG1hc2tpbmdGYWNldHMuZm9yRWFjaCgobWFza2luZ0ZhY2V0KSA9PiB7XG4gICAgY29uc3QgdW5tYXNrZWRGYWNldHMgPSBbXTtcblxuICAgIGZhY2V0cy5mb3JFYWNoKChmYWNldCkgPT4ge1xuICAgICAgbWFza2luZ0ZhY2V0Lm1hc2tGYWNldChmYWNldCwgdW5tYXNrZWRGYWNldHMsIG1hcmdpbk9mRXJyb3IpO1xuICAgIH0pO1xuXG4gICAgZmFjZXRzID0gdW5tYXNrZWRGYWNldHM7ICAvLy9cbiAgfSk7XG5cbiAgZWxlbWVudC5zZXRGYWNldHMoZmFjZXRzKTtcblxuICBjb25zdCBjaGlsZEVsZW1lbnRzID0gZWxlbWVudC5nZXRDaGlsZEVsZW1lbnRzKCk7XG5cbiAgY2hpbGRFbGVtZW50cy5mb3JFYWNoKChjaGlsZEVsZW1lbnQpID0+IHtcbiAgICBjb25zdCBlbGVtZW50ID0gY2hpbGRFbGVtZW50OyAvLy9cblxuICAgIG1hc2tFbGVtZW50KGVsZW1lbnQsIG1hc2tpbmdGYWNldHMsIG1hcmdpbk9mRXJyb3IpO1xuICB9KTtcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIGVsZW1lbnRzRnJvbUNoaWxkRWxlbWVudHMoY2hpbGRFbGVtZW50cywgQ2xhc3MpIHtcbiAgY29uc3QgZWxlbWVudHMgPSBjaGlsZEVsZW1lbnRzLnJlZHVjZSgoZWxlbWVudHMsIGNoaWxkRWxlbWVudCkgPT4ge1xuICAgIGlmIChDbGFzcy5wcm90b3R5cGUuaXNQcm90b3R5cGVPZihjaGlsZEVsZW1lbnQpKSB7XG4gICAgICBjb25zdCBlbGVtZW50ID0gY2hpbGRFbGVtZW50OyAgLy8vXG5cbiAgICAgIGVsZW1lbnRzLnB1c2goZWxlbWVudCk7XG4gICAgfVxuICAgIHJldHVybiBlbGVtZW50cztcbiAgfSwgW10pO1xuXG4gIHJldHVybiBlbGVtZW50cztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGVsZW1lbnRGcm9tQ2hpbGRFbGVtZW50cyhjaGlsZEVsZW1lbnRzLCBDbGFzcykge1xuICBjb25zdCBlbGVtZW50ID0gY2hpbGRFbGVtZW50cy5yZWR1Y2UoKGVsZW1lbnQsIGNoaWxkRWxlbWVudCkgPT4ge1xuICAgIGlmIChlbGVtZW50ID09PSBudWxsKSB7XG4gICAgICBpZiAoQ2xhc3MucHJvdG90eXBlLmlzUHJvdG90eXBlT2YoY2hpbGRFbGVtZW50KSkge1xuICAgICAgICBlbGVtZW50ID0gY2hpbGRFbGVtZW50OyAgLy8vXG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIGVsZW1lbnQ7XG4gIH0sIG51bGwpO1xuXG4gIHJldHVybiBlbGVtZW50O1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgTWFzayBmcm9tIFwiLi9tYXNrXCI7XG5pbXBvcnQgRWxlbWVudCBmcm9tIFwiLi4vZWxlbWVudFwiO1xuXG5pbXBvcnQgeyBjb21wb3NlVHJhbnNmb3JtIH0gZnJvbSBcIi4uL3V0aWxpdGllcy90cmFuc2Zvcm1cIjtcbmltcG9ydCB7IGVsZW1lbnRzRnJvbUNoaWxkRWxlbWVudHMgfSBmcm9tIFwiLi4vdXRpbGl0aWVzL2VsZW1lbnRcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ2FudmFzRWxlbWVudCBleHRlbmRzIEVsZW1lbnQge1xuICBjb25zdHJ1Y3RvcihtYXNrUmVmZXJlbmNlLCB0cmFuc2Zvcm0sIGZhY2V0cywgbWFza3MpIHtcbiAgICBzdXBlcigpO1xuXG4gICAgdGhpcy5tYXNrUmVmZXJlbmNlID0gbWFza1JlZmVyZW5jZTtcbiAgICB0aGlzLnRyYW5zZm9ybSA9IHRyYW5zZm9ybTtcbiAgICB0aGlzLmZhY2V0cyA9IGZhY2V0cztcbiAgICB0aGlzLm1hc2tzID0gbWFza3M7XG4gIH1cblxuICBnZXRNYXNrUmVmZXJlbmNlKCkge1xuICAgIHJldHVybiB0aGlzLm1hc2tSZWZlcmVuY2U7XG4gIH1cblxuICBnZXRUcmFuc2Zvcm0oKSB7XG4gICAgcmV0dXJuIHRoaXMudHJhbnNmb3JtO1xuICB9XG5cbiAgZ2V0RmFjZXRzKCkge1xuICAgIHJldHVybiB0aGlzLmZhY2V0cztcbiAgfVxuXG4gIGdldE1hc2tzKCkge1xuICAgIHJldHVybiB0aGlzLm1hc2tzO1xuICB9XG5cbiAgc2V0RmFjZXRzKGZhY2V0cykge1xuICAgIHRoaXMuZmFjZXRzID0gZmFjZXRzO1xuICB9XG5cbiAgYXBwbHlNYXNrKG1hc2tzLCBtYXJnaW5PZkVycm9yKSB7XG4gICAgaWYgKHRoaXMubWFza1JlZmVyZW5jZSAhPT0gbnVsbCkge1xuICAgICAgY29uc3QgbWFzayA9IG1hc2tzLmZpbmQoKG1hc2spID0+IHtcbiAgICAgICAgY29uc3QgcmVmZXJlbmNlID0gbWFzay5nZXRSZWZlcmVuY2UoKTtcblxuICAgICAgICBpZiAocmVmZXJlbmNlID09PSB0aGlzLm1hc2tSZWZlcmVuY2UpIHtcbiAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfSkgfHwgbnVsbDsgLy8vXG5cbiAgICAgIGlmIChtYXNrICE9PSBudWxsKSB7XG4gICAgICAgIGNvbnN0IGVsZW1lbnQgPSB0aGlzOyAvLy9cblxuICAgICAgICBtYXNrLm1hc2tFbGVtZW50KGVsZW1lbnQsIG1hcmdpbk9mRXJyb3IpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGFwcGx5VHJhbnNmb3JtKHRyYW5zZm9ybSkge1xuICAgIGNvbnN0IGNoaWxkRWxlbWVudHMgPSB0aGlzLmdldENoaWxkRWxlbWVudHMoKTtcblxuICAgIHRoaXMuZmFjZXRzLmZvckVhY2goKGZhY2V0KSA9PiB7XG4gICAgICBmYWNldC5hcHBseVRyYW5zZm9ybSh0cmFuc2Zvcm0pO1xuICAgIH0pO1xuXG4gICAgY2hpbGRFbGVtZW50cy5mb3JFYWNoKChjaGlsZEVsZW1lbnQpID0+IHtcbiAgICAgIGNoaWxkRWxlbWVudC5hcHBseVRyYW5zZm9ybSh0cmFuc2Zvcm0pO1xuICAgIH0pO1xuICB9XG5cbiAgY3JlYXRlRmFjZXRzKG1hcmdpbk9mRXJyb3IpIHtcbiAgICBjb25zdCBjaGlsZEVsZW1lbnRzID0gdGhpcy5nZXRDaGlsZEVsZW1lbnRzKCk7XG5cbiAgICBjaGlsZEVsZW1lbnRzLmZvckVhY2goKGNoaWxkRWxlbWVudCkgPT4ge1xuICAgICAgY2hpbGRFbGVtZW50LmNyZWF0ZUZhY2V0cyhtYXJnaW5PZkVycm9yKTtcbiAgICB9KTtcbiAgfVxuXG4gIG1hc2tGYWNldHMobWFza3MsIG1hcmdpbk9mRXJyb3IpIHtcbiAgICBtYXNrcyA9IFsgLi4ubWFza3MsIC4uLnRoaXMubWFza3MgXTsgLy8vXG5cbiAgICBjb25zdCBjaGlsZEVsZW1lbnRzID0gdGhpcy5nZXRDaGlsZEVsZW1lbnRzKCk7XG5cbiAgICBjaGlsZEVsZW1lbnRzLmZvckVhY2goKGNoaWxkRWxlbWVudCkgPT4ge1xuICAgICAgY2hpbGRFbGVtZW50Lm1hc2tGYWNldHMobWFza3MsIG1hcmdpbk9mRXJyb3IpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5hcHBseVRyYW5zZm9ybSh0aGlzLnRyYW5zZm9ybSk7ICAvLy9cblxuICAgIHRoaXMuYXBwbHlNYXNrKG1hc2tzLCBtYXJnaW5PZkVycm9yKTtcbiAgfVxuXG4gIGFkZEZhY2V0cyhjb2xvdXJSZW5kZXJlciwgdGV4dHVyZVJlbmRlcmVyKSB7XG4gICAgY29uc3QgY2hpbGRFbGVtZW50cyA9IHRoaXMuZ2V0Q2hpbGRFbGVtZW50cygpO1xuXG4gICAgY2hpbGRFbGVtZW50cy5mb3JFYWNoKChjaGlsZEVsZW1lbnQpID0+IHtcbiAgICAgIGNoaWxkRWxlbWVudC5hZGRGYWNldHMoY29sb3VyUmVuZGVyZXIsIHRleHR1cmVSZW5kZXJlcik7XG4gICAgfSk7XG4gIH1cblxuICBzdGF0aWMgZnJvbVByb3BlcnRpZXMoQ2xhc3MsIHByb3BlcnRpZXMsIC4uLnJlbWFpbmluZ0FyZ3VtZW50cykge1xuICAgIGNvbnN0IHsgY2hpbGRFbGVtZW50cywgc2NhbGUgPSBudWxsLCBwb3NpdGlvbiA9IG51bGwsIHJvdGF0aW9ucyA9IG51bGwsIG1hc2tSZWZlcmVuY2UgPSBudWxsIH0gPSBwcm9wZXJ0aWVzLFxuICAgICAgICAgIHRyYW5zZm9ybSA9IGNvbXBvc2VUcmFuc2Zvcm0oc2NhbGUsIHBvc2l0aW9uLCByb3RhdGlvbnMpLFxuICAgICAgICAgIGZhY2V0cyA9IFtdLFxuICAgICAgICAgIG1hc2tzID0gZWxlbWVudHNGcm9tQ2hpbGRFbGVtZW50cyhjaGlsZEVsZW1lbnRzLCBNYXNrKSxcbiAgICAgICAgICBjYW52YXNFbGVtZW50ID0gRWxlbWVudC5mcm9tUHJvcGVydGllcyhDbGFzcywgcHJvcGVydGllcywgbWFza1JlZmVyZW5jZSwgdHJhbnNmb3JtLCBmYWNldHMsIG1hc2tzLCAuLi5yZW1haW5pbmdBcmd1bWVudHMpO1xuXG4gICAgcmV0dXJuIGNhbnZhc0VsZW1lbnQ7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IENhbnZhc0VsZW1lbnQgZnJvbSBcIi4uLy4uL2VsZW1lbnQvY2FudmFzXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEZ1bmN0aW9uQ2FudmFzRWxlbWVudCBleHRlbmRzIENhbnZhc0VsZW1lbnQge1xuICBzdGF0aWMgZnJvbVByb3BlcnRpZXMocHJvcGVydGllcykge1xuICAgIGNvbnN0IGZ1bmN0aW9uQ2FudmFzRWxlbWVudCA9IENhbnZhc0VsZW1lbnQuZnJvbVByb3BlcnRpZXMoRnVuY3Rpb25DYW52YXNFbGVtZW50LCBwcm9wZXJ0aWVzKTtcblxuICAgIHJldHVybiBmdW5jdGlvbkNhbnZhc0VsZW1lbnQ7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIHJlbW92ZUZhbHNleUVsZW1lbnRzKGVsZW1lbnRzKSB7XG4gIGVsZW1lbnRzID0gZWxlbWVudHMucmVkdWNlKChlbGVtZW50cywgZWxlbWVudCkgPT4ge1xuICAgIGlmIChlbGVtZW50KSB7XG4gICAgICBlbGVtZW50cy5wdXNoKGVsZW1lbnQpO1xuICAgIH1cblxuICAgIHJldHVybiBlbGVtZW50cztcbiAgfSwgW10pO1xuXG4gIHJldHVybiBlbGVtZW50cztcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IEVsZW1lbnQgZnJvbSBcIi4vZWxlbWVudFwiO1xuaW1wb3J0IEZ1bmN0aW9uQ2FudmFzRWxlbWVudCBmcm9tIFwiLi9lbGVtZW50L2NhbnZhcy9mdW5jdGlvblwiO1xuXG5pbXBvcnQgeyBGVU5DVElPTiB9IGZyb20gXCIuL2NvbnN0YW50c1wiO1xuaW1wb3J0IHsgZmxhdHRlbiwgZ3VhcmFudGVlIH0gZnJvbSBcIi4vdXRpbGl0aWVzL2FycmF5XCI7XG5pbXBvcnQgeyByZW1vdmVGYWxzZXlFbGVtZW50cyB9IGZyb20gXCIuL3V0aWxpdGllcy9lbGVtZW50c1wiO1xuXG5mdW5jdGlvbiBjcmVhdGVFbGVtZW50KGZpcnN0QXJndW1lbnQsIHByb3BlcnRpZXMsIC4uLmNoaWxkRWxlbWVudHMpIHtcbiAgcHJvcGVydGllcyA9IHByb3BlcnRpZXMgfHwge307ICAvLy9cblxuICBjaGlsZEVsZW1lbnRzID0gc2FuaXRpc2VDaGlsZEVsZW1lbnRzKGNoaWxkRWxlbWVudHMpOyAvLy9cblxuICBsZXQgZWxlbWVudDtcblxuICBpZiAoRWxlbWVudC5pc1Byb3RvdHlwZU9mKGZpcnN0QXJndW1lbnQpKSB7XG4gICAgY29uc3QgQ2xhc3MgPSBmaXJzdEFyZ3VtZW50OyAgLy8vXG5cbiAgICBPYmplY3QuYXNzaWduKHByb3BlcnRpZXMsIHtcbiAgICAgIGNoaWxkRWxlbWVudHNcbiAgICB9KTtcblxuICAgIGVsZW1lbnQgPSBDbGFzcy5mcm9tUHJvcGVydGllcyhwcm9wZXJ0aWVzKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZmlyc3RBcmd1bWVudCA9PT0gRlVOQ1RJT04pIHtcbiAgICBjb25zdCBmdW5jID0gZmlyc3RBcmd1bWVudCwgIC8vL1xuICAgICAgICAgIGNoaWxkRWxlbWVudHMgPSBndWFyYW50ZWUoZnVuYyhwcm9wZXJ0aWVzKSk7XG5cbiAgICBPYmplY3QuYXNzaWduKHByb3BlcnRpZXMsIHtcbiAgICAgIGNoaWxkRWxlbWVudHNcbiAgICB9KTtcblxuICAgIGVsZW1lbnQgPSBGdW5jdGlvbkNhbnZhc0VsZW1lbnQuZnJvbVByb3BlcnRpZXMocHJvcGVydGllcyk7XG4gIH1cblxuICByZXR1cm4gZWxlbWVudDtcbn1cblxuY29uc3QgUmVhY3QgPSB7XG4gIGNyZWF0ZUVsZW1lbnRcbn07XG5cbmV4cG9ydCBkZWZhdWx0IFJlYWN0O1xuXG5mdW5jdGlvbiBzYW5pdGlzZUNoaWxkRWxlbWVudHMoY2hpbGRFbGVtZW50cykge1xuICBjaGlsZEVsZW1lbnRzID0gZmxhdHRlbihjaGlsZEVsZW1lbnRzKTtcblxuICBjaGlsZEVsZW1lbnRzID0gcmVtb3ZlRmFsc2V5RWxlbWVudHMoY2hpbGRFbGVtZW50cyk7XG5cbiAgcmV0dXJuIGNoaWxkRWxlbWVudHM7XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBSZWFjdCBmcm9tIFwiLi9yZWFjdFwiO1xuXG5PYmplY3QuYXNzaWduKGdsb2JhbFRoaXMsIHtcbiAgUmVhY3Rcbn0pO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBERUZBVUxUX0RFUFRIIH0gZnJvbSBcIi4uL2RlZmF1bHRzXCI7XG5cbmZ1bmN0aW9uIGNsZWFyRGVwdGgoZGVwdGggPSBERUZBVUxUX0RFUFRIKSB7XG4gIHRoaXMuY29udGV4dC5jbGVhckRlcHRoKGRlcHRoKTsgXG59XG5cbmZ1bmN0aW9uIGNsZWFyRGVwdGhCdWZmZXIoKSB7XG4gIGNvbnN0IHsgREVQVEhfQlVGRkVSX0JJVCB9ID0gdGhpcy5jb250ZXh0LFxuICAgICAgICBtYXNrID0gREVQVEhfQlVGRkVSX0JJVDtcblxuICB0aGlzLmNvbnRleHQuY2xlYXIobWFzayk7XG59XG5cbmZ1bmN0aW9uIGVuYWJsZURlcHRoVGVzdGluZygpIHtcbiAgY29uc3QgeyBERVBUSF9URVNULCBMRVFVQUwgfSA9IHRoaXMuY29udGV4dCxcbiAgICAgICAgY2FwYWNpdHkgPSBERVBUSF9URVNULFxuICAgICAgICBkZXB0aENvbXBhcmlzb25GdW5jdGlvbiA9IExFUVVBTDtcblxuICB0aGlzLmNvbnRleHQuZW5hYmxlKGNhcGFjaXR5KTtcblxuICB0aGlzLmNvbnRleHQuZGVwdGhGdW5jKGRlcHRoQ29tcGFyaXNvbkZ1bmN0aW9uKTtcbn1cblxuY29uc3QgZGVwdGhNaXhpbnMgPSB7XG4gIGNsZWFyRGVwdGgsXG4gIGNsZWFyRGVwdGhCdWZmZXIsXG4gIGVuYWJsZURlcHRoVGVzdGluZ1xufTtcblxuZXhwb3J0IGRlZmF1bHQgZGVwdGhNaXhpbnM7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBTSEFERVJfRVJST1IgPSBcIlVuYWJsZSB0byBjcmVhdGUgdGhlIHNoYWRlci5cIjtcbmV4cG9ydCBjb25zdCBXRUJfR0xfQ09OVEVYVF9FUlJPUiA9IFwiVW5hYmxlIHRvIGdldCB0aGUgV2ViR0wgY29udGV4dC5cIjtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgU0hBREVSX0VSUk9SIH0gZnJvbSBcIi4uL2Vycm9yc1wiO1xuXG5mdW5jdGlvbiBjcmVhdGVTaGFkZXIodHlwZSwgc2hhZGVyU291cmNlKSB7XG4gIGNvbnN0IHsgQ09NUElMRV9TVEFUVVMgfSA9IHRoaXMuY29udGV4dCxcbiAgICAgICAgcG5hbWUgPSBDT01QSUxFX1NUQVRVUyxcbiAgICAgICAgc2hhZGVyID0gdGhpcy5jb250ZXh0LmNyZWF0ZVNoYWRlcih0eXBlKTtcblxuICB0aGlzLmNvbnRleHQuc2hhZGVyU291cmNlKHNoYWRlciwgc2hhZGVyU291cmNlKTtcblxuICB0aGlzLmNvbnRleHQuY29tcGlsZVNoYWRlcihzaGFkZXIpO1xuXG4gIGNvbnN0IGNvbXBpbGVTdGF0dXMgPSB0aGlzLmNvbnRleHQuZ2V0U2hhZGVyUGFyYW1ldGVyKHNoYWRlciwgcG5hbWUpO1xuXG4gIGlmICghY29tcGlsZVN0YXR1cykge1xuICAgIHRocm93IG5ldyBFcnJvcihTSEFERVJfRVJST1IpO1xuICB9XG5cbiAgcmV0dXJuIHNoYWRlcjtcbn1cblxuZnVuY3Rpb24gY3JlYXRlVmVydGV4U2hhZGVyKHZlcnRleFNoYWRlclNvdXJjZSwgY2FudmFzKSB7XG4gIGNvbnN0IHsgVkVSVEVYX1NIQURFUiB9ID0gdGhpcy5jb250ZXh0LFxuICAgICAgICB0eXBlID0gVkVSVEVYX1NIQURFUixcbiAgICAgICAgdmVydGV4U2hhZGVyID0gdGhpcy5jcmVhdGVTaGFkZXIodHlwZSwgdmVydGV4U2hhZGVyU291cmNlKTtcblxuICByZXR1cm4gdmVydGV4U2hhZGVyO1xufVxuXG5mdW5jdGlvbiBjcmVhdGVGcmFnbWVudFNoYWRlcihmcmFnbWVudFNoYWRlclNvdXJjZSwgY2FudmFzKSB7XG4gIGNvbnN0IHsgRlJBR01FTlRfU0hBREVSIH0gPSB0aGlzLmNvbnRleHQsXG4gICAgICAgIHR5cGUgPSBGUkFHTUVOVF9TSEFERVIsXG4gICAgICAgIGZyYWdtZW50U2hhZGVyID0gdGhpcy5jcmVhdGVTaGFkZXIodHlwZSwgZnJhZ21lbnRTaGFkZXJTb3VyY2UpO1xuXG4gIHJldHVybiBmcmFnbWVudFNoYWRlcjtcbn1cblxuY29uc3Qgc2hhZGVyTWl4aW5zID0ge1xuICBjcmVhdGVTaGFkZXIsXG4gIGNyZWF0ZVZlcnRleFNoYWRlcixcbiAgY3JlYXRlRnJhZ21lbnRTaGFkZXJcbn07XG5cbmV4cG9ydCBkZWZhdWx0IHNoYWRlck1peGlucztcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZnVuY3Rpb24gY3JlYXRlRWxlbWVudEJ1ZmZlcihkYXRhKSB7XG4gIGNvbnN0IHsgRUxFTUVOVF9BUlJBWV9CVUZGRVIsIFNUQVRJQ19EUkFXIH0gPSB0aGlzLmNvbnRleHQsXG4gICAgICAgIHRhcmdldCA9IEVMRU1FTlRfQVJSQVlfQlVGRkVSLFxuICAgICAgICB1c2FnZSA9IFNUQVRJQ19EUkFXLFxuICAgICAgICB1aW50MTZBcnJheSA9IG5ldyBVaW50MTZBcnJheShkYXRhKSxcbiAgICAgICAgZWxlbWVudEJ1ZmZlciA9IHRoaXMuY29udGV4dC5jcmVhdGVCdWZmZXIoKTtcblxuICB0aGlzLmNvbnRleHQuYmluZEJ1ZmZlcih0YXJnZXQsIGVsZW1lbnRCdWZmZXIpO1xuXG4gIHRoaXMuY29udGV4dC5idWZmZXJEYXRhKHRhcmdldCwgdWludDE2QXJyYXksIHVzYWdlKTtcblxuICByZXR1cm4gZWxlbWVudEJ1ZmZlcjtcbn1cblxuZnVuY3Rpb24gYmluZEVsZW1lbnRCdWZmZXIoZWxlbWVudEJ1ZmZlcikge1xuICBjb25zdCB7IEVMRU1FTlRfQVJSQVlfQlVGRkVSIH0gPSB0aGlzLmNvbnRleHQsXG4gICAgICAgIHRhcmdldCA9IEVMRU1FTlRfQVJSQVlfQlVGRkVSO1xuXG4gIHRoaXMuY29udGV4dC5iaW5kQnVmZmVyKHRhcmdldCwgZWxlbWVudEJ1ZmZlcik7XG59XG5cbmZ1bmN0aW9uIGNyZWF0ZUJ1ZmZlcihkYXRhKSB7XG4gIGNvbnN0IHsgQVJSQVlfQlVGRkVSLCBTVEFUSUNfRFJBVyB9ID0gdGhpcy5jb250ZXh0LFxuICAgICAgICB0YXJnZXQgPSBBUlJBWV9CVUZGRVIsXG4gICAgICAgIHVzYWdlID0gU1RBVElDX0RSQVcsXG4gICAgICAgIGJ1ZmZlciA9IHRoaXMuY29udGV4dC5jcmVhdGVCdWZmZXIoKSxcbiAgICAgICAgZmxvYXQzMkFycmF5ID0gbmV3IEZsb2F0MzJBcnJheShkYXRhKTtcblxuICB0aGlzLmNvbnRleHQuYmluZEJ1ZmZlcih0YXJnZXQsIGJ1ZmZlcik7XG5cbiAgdGhpcy5jb250ZXh0LmJ1ZmZlckRhdGEodGFyZ2V0LCBmbG9hdDMyQXJyYXksIHVzYWdlKTtcblxuICByZXR1cm4gYnVmZmVyO1xufVxuXG5mdW5jdGlvbiBiaW5kQnVmZmVyKGJ1ZmZlciwgYXR0cmlidXRlTG9jYXRpb24sIGNvbXBvbmVudHMpIHtcbiAgY29uc3QgeyBBUlJBWV9CVUZGRVIsIEZMT0FUIH0gPSB0aGlzLmNvbnRleHQsXG4gICAgICAgIHRhcmdldCA9IEFSUkFZX0JVRkZFUixcbiAgICAgICAgdHlwZSA9IEZMT0FULFxuICAgICAgICBub3JtYWxpemUgPSBmYWxzZSxcbiAgICAgICAgc3RyaWRlID0gMCxcbiAgICAgICAgb2Zmc2V0ID0gMDtcblxuICB0aGlzLmNvbnRleHQuYmluZEJ1ZmZlcih0YXJnZXQsIGJ1ZmZlcik7XG5cbiAgdGhpcy5jb250ZXh0LnZlcnRleEF0dHJpYlBvaW50ZXIoYXR0cmlidXRlTG9jYXRpb24sIGNvbXBvbmVudHMsIHR5cGUsIG5vcm1hbGl6ZSwgc3RyaWRlLCBvZmZzZXQpO1xuXG4gIHRoaXMuY29udGV4dC5lbmFibGVWZXJ0ZXhBdHRyaWJBcnJheShhdHRyaWJ1dGVMb2NhdGlvbik7XG59XG5cbmNvbnN0IGJ1ZmZlck1peGlucyA9IHtcbiAgY3JlYXRlRWxlbWVudEJ1ZmZlcixcbiAgYmluZEVsZW1lbnRCdWZmZXIsXG4gIGNyZWF0ZUJ1ZmZlcixcbiAgYmluZEJ1ZmZlclxufTtcblxuZXhwb3J0IGRlZmF1bHQgYnVmZmVyTWl4aW5zO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5mdW5jdGlvbiBjbGVhckNvbG91cihjb2xvdXIpIHtcbiAgY29uc3QgWyByLCBnLCBiLCBhID0gMSBdID0gIGNvbG91cjtcblxuICB0aGlzLmNvbnRleHQuY2xlYXJDb2xvcihyLCBnLCBiLCBhKTtcbn1cblxuZnVuY3Rpb24gY2xlYXJDb2xvdXJCdWZmZXIoKSB7XG4gIGNvbnN0IHsgQ09MT1JfQlVGRkVSX0JJVCB9ID0gdGhpcy5jb250ZXh0LFxuICAgICAgICBtYXNrID0gQ09MT1JfQlVGRkVSX0JJVDtcblxuICB0aGlzLmNvbnRleHQuY2xlYXIobWFzayk7XG59XG5cbmNvbnN0IGNvbG91ck1peGlucyA9IHtcbiAgY2xlYXJDb2xvdXIsXG4gIGNsZWFyQ29sb3VyQnVmZmVyXG59O1xuXG5leHBvcnQgZGVmYXVsdCBjb2xvdXJNaXhpbnM7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmZ1bmN0aW9uIGFwcGx5TWF0cml4KHVuaWZvcm1Mb2NhdGlvbiwgbWF0cml4KSB7XG4gIGNvbnN0IHRyYW5zcG9zZSA9IGZhbHNlOyAgLy8vXG5cbiAgdGhpcy5jb250ZXh0LnVuaWZvcm1NYXRyaXg0ZnYodW5pZm9ybUxvY2F0aW9uLCB0cmFuc3Bvc2UsIG1hdHJpeCk7XG59XG5cbmNvbnN0IG1hdHJpeE1peGlucyA9IHtcbiAgYXBwbHlNYXRyaXhcbn07XG5cbmV4cG9ydCBkZWZhdWx0IG1hdHJpeE1peGlucztcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgRVhUX1RFWFRVUkVfRklMVEVSX0FOSVNPVFJPUElDLFxuICAgICAgICAgTU9aX0VYVF9URVhUVVJFX0ZJTFRFUl9BTklTT1RST1BJQyxcbiAgICAgICAgIFdFQktJVF9FWFRfVEVYVFVSRV9GSUxURVJfQU5JU09UUk9QSUMgfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5cbmZ1bmN0aW9uIGNyZWF0ZVRleHR1cmUoaW1hZ2UsIGluZGV4LCByZXBlYXQpIHtcblx0Y29uc3QgeyBSR0JBLCBMSU5FQVIsIFVOU0lHTkVEX0JZVEUsIFRFWFRVUkUwLCBURVhUVVJFXzJELCBURVhUVVJFX1dSQVBfUywgVEVYVFVSRV9XUkFQX1QsIFVOUEFDS19GTElQX1lfV0VCR0wsIENMQU1QX1RPX0VER0UsIE5FQVJFU1QsIFJFUEVBVCwgVEVYVFVSRV9NSU5fRklMVEVSIH0gPSB0aGlzLmNvbnRleHQsXG5cdFx0XHRcdHRhcmdldCA9IFRFWFRVUkUwICsgaW5kZXgsXG5cdFx0XHRcdGxldmVsID0gMCxcblx0XHRcdFx0aW50ZXJuYWxGb3JtYXQgPSBSR0JBLFxuXHRcdFx0XHRmb3JtYXQgPSBSR0JBLFxuXHRcdFx0XHR0eXBlID0gVU5TSUdORURfQllURSxcblx0XHRcdFx0dGV4dHVyZSA9IHRoaXMuY29udGV4dC5jcmVhdGVUZXh0dXJlKCk7XG5cbiAgdGhpcy5jb250ZXh0LmFjdGl2ZVRleHR1cmUodGFyZ2V0KTtcblxuICB0aGlzLmNvbnRleHQuYmluZFRleHR1cmUoVEVYVFVSRV8yRCwgdGV4dHVyZSk7XG5cbiAgdGhpcy5jb250ZXh0LnBpeGVsU3RvcmVpKFVOUEFDS19GTElQX1lfV0VCR0wsIHRydWUpO1xuXG4gIHRoaXMuY29udGV4dC50ZXhJbWFnZTJEKFRFWFRVUkVfMkQsIGxldmVsLCBpbnRlcm5hbEZvcm1hdCwgZm9ybWF0LCB0eXBlLCBpbWFnZSk7XG5cbiAgaWYgKHJlcGVhdCkge1xuICAgIHRoaXMuY29udGV4dC50ZXhQYXJhbWV0ZXJpKFRFWFRVUkVfMkQsIFRFWFRVUkVfV1JBUF9TLCBSRVBFQVQpO1xuICAgIHRoaXMuY29udGV4dC50ZXhQYXJhbWV0ZXJpKFRFWFRVUkVfMkQsIFRFWFRVUkVfV1JBUF9ULCBSRVBFQVQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuY29udGV4dC50ZXhQYXJhbWV0ZXJpKFRFWFRVUkVfMkQsIFRFWFRVUkVfV1JBUF9TLCBDTEFNUF9UT19FREdFKTtcbiAgICB0aGlzLmNvbnRleHQudGV4UGFyYW1ldGVyaShURVhUVVJFXzJELCBURVhUVVJFX1dSQVBfVCwgQ0xBTVBfVE9fRURHRSk7XG4gIH1cblxuXHR0aGlzLmNvbnRleHQudGV4UGFyYW1ldGVyaShURVhUVVJFXzJELCBURVhUVVJFX01JTl9GSUxURVIsIExJTkVBUik7XG5cblx0cmV0dXJuIHRleHR1cmU7XG59XG5cbmZ1bmN0aW9uIGVuYWJsZUFuaXNvdHJvcGljRmlsdGVyaW5nKCkge1xuICBjb25zdCBleHRlbnNpb24gPSAoXG4gICAgdGhpcy5jb250ZXh0LmdldEV4dGVuc2lvbihFWFRfVEVYVFVSRV9GSUxURVJfQU5JU09UUk9QSUMpIHx8XG4gICAgdGhpcy5jb250ZXh0LmdldEV4dGVuc2lvbihNT1pfRVhUX1RFWFRVUkVfRklMVEVSX0FOSVNPVFJPUElDKSB8fFxuICAgIHRoaXMuY29udGV4dC5nZXRFeHRlbnNpb24oV0VCS0lUX0VYVF9URVhUVVJFX0ZJTFRFUl9BTklTT1RST1BJQylcbiAgKTtcblxuICBpZiAoZXh0ZW5zaW9uKSB7XG4gICAgY29uc3QgeyBURVhUVVJFXzJEIH0gPSB0aGlzLmNvbnRleHQsXG4gICAgICAgICAgeyBNQVhfVEVYVFVSRV9NQVhfQU5JU09UUk9QWV9FWFQsIFRFWFRVUkVfTUFYX0FOSVNPVFJPUFlfRVhUIH0gPSBleHRlbnNpb24sXG4gICAgICAgICAgbWF4aW11bSA9IHRoaXMuY29udGV4dC5nZXRQYXJhbWV0ZXIoTUFYX1RFWFRVUkVfTUFYX0FOSVNPVFJPUFlfRVhUKTtcblxuICAgIHRoaXMuY29udGV4dC50ZXhQYXJhbWV0ZXJmKFRFWFRVUkVfMkQsIFRFWFRVUkVfTUFYX0FOSVNPVFJPUFlfRVhULCBtYXhpbXVtKTtcbiAgfVxufVxuXG5jb25zdCB0ZXh0dXJlTWl4aW5zID0ge1xuICBjcmVhdGVUZXh0dXJlLFxuICBlbmFibGVBbmlzb3Ryb3BpY0ZpbHRlcmluZ1xufTtcblxuZXhwb3J0IGRlZmF1bHQgdGV4dHVyZU1peGlucztcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuZnVuY3Rpb24gY3JlYXRlUHJvZ3JhbSh2ZXJ0ZXhTaGFkZXIsIGZyYWdtZW50U2hhZGVyKSB7XG4gIGNvbnN0IHByb2dyYW0gPSB0aGlzLmNvbnRleHQuY3JlYXRlUHJvZ3JhbSgpO1xuXG4gIHRoaXMuY29udGV4dC5hdHRhY2hTaGFkZXIocHJvZ3JhbSwgdmVydGV4U2hhZGVyKTtcblxuICB0aGlzLmNvbnRleHQuYXR0YWNoU2hhZGVyKHByb2dyYW0sIGZyYWdtZW50U2hhZGVyKTtcbiAgXG4gIHRoaXMuY29udGV4dC5saW5rUHJvZ3JhbShwcm9ncmFtKTtcbiAgXG4gIHJldHVybiBwcm9ncmFtO1xufVxuXG5mdW5jdGlvbiB1c2VQcm9ncmFtKHByb2dyYW0pIHtcbiAgdGhpcy5jb250ZXh0LnVzZVByb2dyYW0ocHJvZ3JhbSk7XG59XG5cbmNvbnN0IHByb2dyYW1NaXhpbnMgPSB7XG4gIGNyZWF0ZVByb2dyYW0sXG4gIHVzZVByb2dyYW1cbn07XG5cbmV4cG9ydCBkZWZhdWx0IHByb2dyYW1NaXhpbnM7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmZ1bmN0aW9uIGVuYWJsZUJsZW5kaW5nKCkge1xuICBjb25zdCB7IEJMRU5ELCBTUkNfQUxQSEEsIE9ORSB9ID0gdGhpcy5jb250ZXh0LFxuICAgICAgICBjYXBhY2l0eSA9IEJMRU5ELFxuICAgICAgICBzb3VyY2VGYWN0b3IgPSBTUkNfQUxQSEEsXG4gICAgICAgIGRlc3RpbmF0aW9uRmFjdG9yID0gT05FO1xuXG4gIHRoaXMuY29udGV4dC5lbmFibGUoY2FwYWNpdHkpO1xuXG4gIHRoaXMuY29udGV4dC5ibGVuZEZ1bmMoc291cmNlRmFjdG9yLCBkZXN0aW5hdGlvbkZhY3Rvcik7XG59XG5cbmNvbnN0IGJsZW5kaW5nTWl4aW5zID0ge1xuICBlbmFibGVCbGVuZGluZ1xufTtcblxuZXhwb3J0IGRlZmF1bHQgYmxlbmRpbmdNaXhpbnM7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmZ1bmN0aW9uIGdldFVuaWZvcm1Mb2NhdGlvbihwcm9ncmFtLCBuYW1lKSB7XG4gIHJldHVybiB0aGlzLmNvbnRleHQuZ2V0VW5pZm9ybUxvY2F0aW9uKHByb2dyYW0sIG5hbWUpO1xufVxuXG5mdW5jdGlvbiBnZXRBdHRyaWJ1dGVMb2NhdGlvbihwcm9ncmFtLCBuYW1lKSB7XG4gIHJldHVybiB0aGlzLmNvbnRleHQuZ2V0QXR0cmliTG9jYXRpb24ocHJvZ3JhbSwgbmFtZSk7XG59XG5cbmZ1bmN0aW9uIHNldFVuaWZvcm1Mb2NhdGlvbkludGVnZXJWYWx1ZSh1bmlmb3JtTG9jYXRpb24sIGludGVnZXJWYWx1ZSkge1xuICB0aGlzLmNvbnRleHQudW5pZm9ybTFpKHVuaWZvcm1Mb2NhdGlvbiwgaW50ZWdlclZhbHVlKTtcbn1cblxuY29uc3QgbG9jYXRpb25NaXhpbnMgPSB7XG4gIGdldFVuaWZvcm1Mb2NhdGlvbixcbiAgZ2V0QXR0cmlidXRlTG9jYXRpb24sXG4gIHNldFVuaWZvcm1Mb2NhdGlvbkludGVnZXJWYWx1ZVxufTtcblxuZXhwb3J0IGRlZmF1bHQgbG9jYXRpb25NaXhpbnM7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBkZXB0aE1peGlucyBmcm9tIFwiLi9taXhpbnMvZGVwdGhcIjtcbmltcG9ydCBzaGFkZXJNaXhpbnMgZnJvbSBcIi4vbWl4aW5zL3NoYWRlclwiO1xuaW1wb3J0IGJ1ZmZlck1peGlucyBmcm9tIFwiLi9taXhpbnMvYnVmZmVyXCI7XG5pbXBvcnQgY29sb3VyTWl4aW5zIGZyb20gXCIuL21peGlucy9jb2xvdXJcIjtcbmltcG9ydCBtYXRyaXhNaXhpbnMgZnJvbSBcIi4vbWl4aW5zL21hdHJpeFwiO1xuaW1wb3J0IHRleHR1cmVNaXhpbnMgZnJvbSBcIi4vbWl4aW5zL3RleHR1cmVcIjtcbmltcG9ydCBwcm9ncmFtTWl4aW5zIGZyb20gXCIuL21peGlucy9wcm9ncmFtXCI7XG5pbXBvcnQgYmxlbmRpbmdNaXhpbnMgZnJvbSBcIi4vbWl4aW5zL2JsZW5kaW5nXCI7XG5pbXBvcnQgbG9jYXRpb25NaXhpbnMgZnJvbSBcIi4vbWl4aW5zL2xvY2F0aW9uXCI7XG5cbmltcG9ydCB7IFdFQl9HTF9DT05URVhUX0VSUk9SIH0gZnJvbSBcIi4vZXJyb3JzXCI7XG5pbXBvcnQgeyBXRUJHTCwgV0lEVEgsIEhFSUdIVCwgQ0FOVkFTLCBTVFJJTkcgfSBmcm9tIFwiLi9jb25zdGFudHNcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ2FudmFzIHtcbiAgY29uc3RydWN0b3Ioc2VsZWN0b3IgPSBDQU5WQVMpIHtcbiAgICBjb25zdCBkb21FbGVtZW50ID0gZG9tRWxlbWVudEZyb21TZWxlY3RvcihzZWxlY3RvciksXG4gICAgICAgICAgY29udGV4dCA9IGNvbnRleHRGcm9tRE9NRWxlbWVudChkb21FbGVtZW50KTtcblxuICAgIHRoaXMuZG9tRWxlbWVudCA9IGRvbUVsZW1lbnQ7XG5cbiAgICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuXG4gICAgdGhpcy5lbmFibGVEZXB0aFRlc3RpbmcoKTsgIC8vL1xuICB9XG5cbiAgZ2V0RE9NRWxlbWVudCgpIHtcbiAgICByZXR1cm4gdGhpcy5kb21FbGVtZW50O1xuICB9XG5cbiAgZ2V0Q29udGV4dCgpIHtcbiAgICByZXR1cm4gdGhpcy5jb250ZXh0O1xuICB9XG5cbiAgZ2V0V2lkdGgoKSB7IHJldHVybiB0aGlzLmRvbUVsZW1lbnQud2lkdGg7IH1cblxuICBnZXRIZWlnaHQoKSB7IHJldHVybiB0aGlzLmRvbUVsZW1lbnQuaGVpZ2h0OyB9XG5cbiAgZ2V0Q2xpZW50V2lkdGgoKSB7IHJldHVybiB0aGlzLmRvbUVsZW1lbnQuY2xpZW50V2lkdGg7IH1cblxuICBnZXRDbGllbnRIZWlnaHQoKSB7IHJldHVybiB0aGlzLmRvbUVsZW1lbnQuY2xpZW50SGVpZ2h0OyB9XG5cbiAgc2V0V2lkdGgod2lkdGgpIHsgdGhpcy5kb21FbGVtZW50LnNldEF0dHJpYnV0ZShXSURUSCwgd2lkdGgpOyB9XG5cbiAgc2V0SGVpZ2h0KGhlaWdodCkgeyB0aGlzLmRvbUVsZW1lbnQuc2V0QXR0cmlidXRlKEhFSUdIVCwgaGVpZ2h0KTsgfVxuXG4gIHJlc2l6ZSh3aWR0aCwgaGVpZ2h0KSB7XG4gICAgY29uc3QgeCA9IDAsXG4gICAgICAgICAgeSA9IDA7XG5cbiAgICB0aGlzLnNldFdpZHRoKHdpZHRoKTtcblxuICAgIHRoaXMuc2V0SGVpZ2h0KGhlaWdodCk7XG5cbiAgICB0aGlzLmNvbnRleHQudmlld3BvcnQoeCwgeSwgd2lkdGgsIGhlaWdodCk7XG4gIH1cblxuICBjbGVhcihjb2xvdXIpIHtcbiAgICB0aGlzLmNsZWFyQ29sb3VyKGNvbG91cik7XG4gICAgdGhpcy5jbGVhckRlcHRoKCk7XG4gICAgdGhpcy5jbGVhckRlcHRoQnVmZmVyKCk7XG4gICAgdGhpcy5jbGVhckNvbG91ckJ1ZmZlcigpO1xuICB9XG5cbiAgcmVuZGVyKHJlbmRlcmVyLCBvZmZzZXRzTWF0cml4LCBub3JtYWxzTWF0cml4LCBwb3NpdGlvbk1hdHJpeCwgcm90YXRpb25zTWF0cml4LCBwcm9qZWN0aW9uTWF0cml4KSB7XG4gICAgY29uc3Qgb2Zmc2V0c01hdHJpeFVuaWZvcm1Mb2NhdGlvbiA9IHJlbmRlcmVyLmdldE9mZnNldHNNYXRyaXhVbmlmb3JtTG9jYXRpb24oKSxcbiAgICAgICAgICBub3JtYWxzTWF0cml4VW5pZm9ybUxvY2F0aW9uID0gcmVuZGVyZXIuZ2V0Tm9ybWFsc01hdHJpeFVuaWZvcm1Mb2NhdGlvbigpLFxuICAgICAgICAgIHBvc2l0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uID0gcmVuZGVyZXIuZ2V0UG9zaXRpb25NYXRyaXhVbmlmb3JtTG9jYXRpb24oKSxcbiAgICAgICAgICByb3RhdGlvbnNNYXRyaXhVbmlmb3JtTG9jYXRpb24gPSByZW5kZXJlci5nZXRSb3RhdGlvbnNNYXRyaXhVbmlmb3JtTG9jYXRpb24oKSxcbiAgICAgICAgICBwcm9qZWN0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uID0gcmVuZGVyZXIuZ2V0UHJvamVjdGlvbk1hdHJpeFVuaWZvcm1Mb2NhdGlvbigpO1xuXG4gICAgdGhpcy5hcHBseU1hdHJpeChvZmZzZXRzTWF0cml4VW5pZm9ybUxvY2F0aW9uLCBvZmZzZXRzTWF0cml4KTtcbiAgICB0aGlzLmFwcGx5TWF0cml4KG5vcm1hbHNNYXRyaXhVbmlmb3JtTG9jYXRpb24sIG5vcm1hbHNNYXRyaXgpO1xuICAgIHRoaXMuYXBwbHlNYXRyaXgocG9zaXRpb25NYXRyaXhVbmlmb3JtTG9jYXRpb24sIHBvc2l0aW9uTWF0cml4KTtcbiAgICB0aGlzLmFwcGx5TWF0cml4KHJvdGF0aW9uc01hdHJpeFVuaWZvcm1Mb2NhdGlvbiwgcm90YXRpb25zTWF0cml4KTtcbiAgICB0aGlzLmFwcGx5TWF0cml4KHByb2plY3Rpb25NYXRyaXhVbmlmb3JtTG9jYXRpb24sIHByb2plY3Rpb25NYXRyaXgpO1xuICB9XG5cbiAgZHJhd0VsZW1lbnRzKHN0YXJ0LCBmaW5pc2gpIHtcbiAgICBjb25zdCB7IFRSSUFOR0xFUywgVU5TSUdORURfU0hPUlQgfSA9IHRoaXMuY29udGV4dCxcbiAgICAgICAgICBtb2RlID0gVFJJQU5HTEVTLFxuICAgICAgICAgIHR5cGUgPSBVTlNJR05FRF9TSE9SVCxcbiAgICAgICAgICBjb3VudCA9IGZpbmlzaCAtIHN0YXJ0LFxuICAgICAgICAgIG9mZnNldCA9IHN0YXJ0ICogMjsgLy8vXG5cbiAgICB0aGlzLmNvbnRleHQuZHJhd0VsZW1lbnRzKG1vZGUsIGNvdW50LCB0eXBlLCBvZmZzZXQpXG4gIH1cbn1cblxuT2JqZWN0LmFzc2lnbihDYW52YXMucHJvdG90eXBlLCBkZXB0aE1peGlucyk7XG5PYmplY3QuYXNzaWduKENhbnZhcy5wcm90b3R5cGUsIHNoYWRlck1peGlucyk7XG5PYmplY3QuYXNzaWduKENhbnZhcy5wcm90b3R5cGUsIGJ1ZmZlck1peGlucyk7XG5PYmplY3QuYXNzaWduKENhbnZhcy5wcm90b3R5cGUsIGNvbG91ck1peGlucyk7XG5PYmplY3QuYXNzaWduKENhbnZhcy5wcm90b3R5cGUsIG1hdHJpeE1peGlucyk7XG5PYmplY3QuYXNzaWduKENhbnZhcy5wcm90b3R5cGUsIHRleHR1cmVNaXhpbnMpO1xuT2JqZWN0LmFzc2lnbihDYW52YXMucHJvdG90eXBlLCBwcm9ncmFtTWl4aW5zKTtcbk9iamVjdC5hc3NpZ24oQ2FudmFzLnByb3RvdHlwZSwgYmxlbmRpbmdNaXhpbnMpO1xuT2JqZWN0LmFzc2lnbihDYW52YXMucHJvdG90eXBlLCBsb2NhdGlvbk1peGlucyk7XG5cbmZ1bmN0aW9uIGRvbUVsZW1lbnRGcm9tU2VsZWN0b3Ioc2VsZWN0b3IpIHtcbiAgY29uc3QgZG9tRWxlbWVudCA9ICh0eXBlb2Ygc2VsZWN0b3IgPT09IFNUUklORykgP1xuICAgICAgICAgICAgICAgICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKHNlbGVjdG9yKVswXSA6ICAvLy9cbiAgICAgICAgICAgICAgICAgICAgICAgICBzZWxlY3RvcjsgIC8vL1xuXG4gIHJldHVybiBkb21FbGVtZW50O1xufVxuXG5mdW5jdGlvbiBjb250ZXh0RnJvbURPTUVsZW1lbnQoZG9tRWxlbWVudCkge1xuICBjb25zdCBjb250ZXh0ID0gZG9tRWxlbWVudC5nZXRDb250ZXh0KFdFQkdMKTtcblxuICBpZiAoIWNvbnRleHQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoV0VCX0dMX0NPTlRFWFRfRVJST1IpO1xuICB9XG5cbiAgcmV0dXJuIGNvbnRleHQ7XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IGFkZCB9IGZyb20gXCIuL3V0aWxpdGllcy9hcnJheVwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBSZW5kZXJlciB7XG4gIGNvbnN0cnVjdG9yKGZhY2V0cywgcHJvZ3JhbSwgcmVuZGVyZXJEYXRhLCByZW5kZXJlckJ1ZmZlcnMsIHVuaWZvcm1Mb2NhdGlvbnMsIGF0dHJpYnV0ZUxvY2F0aW9ucykge1xuICAgIHRoaXMuZmFjZXRzID0gZmFjZXRzO1xuICAgIHRoaXMucHJvZ3JhbSA9IHByb2dyYW07XG4gICAgdGhpcy5yZW5kZXJlckRhdGEgPSByZW5kZXJlckRhdGE7XG4gICAgdGhpcy5yZW5kZXJlckJ1ZmZlcnMgPSByZW5kZXJlckJ1ZmZlcnM7XG4gICAgdGhpcy51bmlmb3JtTG9jYXRpb25zID0gdW5pZm9ybUxvY2F0aW9ucztcbiAgICB0aGlzLmF0dHJpYnV0ZUxvY2F0aW9ucyA9IGF0dHJpYnV0ZUxvY2F0aW9ucztcbiAgfVxuXG4gIGdldEZhY2V0cygpIHtcbiAgICByZXR1cm4gdGhpcy5mYWNldHM7XG4gIH1cblxuICBnZXRQcm9ncmFtKCkge1xuICAgIHJldHVybiB0aGlzLnByb2dyYW07XG4gIH1cbiAgXG4gIGdldFJlbmRlcmVyRGF0YSgpIHtcbiAgICByZXR1cm4gdGhpcy5yZW5kZXJlckRhdGE7XG4gIH1cbiAgXG4gIGdldFJlbmRlcmVyQnVmZmVycygpIHtcbiAgICByZXR1cm4gdGhpcy5yZW5kZXJlckJ1ZmZlcnM7XG4gIH1cblxuICBnZXRVbmlmb3JtTG9jYXRpb25zKCkge1xuICAgIHJldHVybiB0aGlzLnVuaWZvcm1Mb2NhdGlvbnM7XG4gIH1cblxuICBnZXRBdHRyaWJ1dGVMb2NhdGlvbnMoKSB7XG4gICAgcmV0dXJuIHRoaXMuYXR0cmlidXRlTG9jYXRpb25zO1xuICB9XG5cbiAgZ2V0Q291bnQoKSB7IHJldHVybiB0aGlzLnJlbmRlcmVyRGF0YS5nZXRDb3VudCgpOyB9XG5cbiAgZ2V0T2Zmc2V0c01hdHJpeFVuaWZvcm1Mb2NhdGlvbigpIHsgcmV0dXJuIHRoaXMudW5pZm9ybUxvY2F0aW9ucy5nZXRPZmZzZXRzTWF0cml4VW5pZm9ybUxvY2F0aW9uKCk7IH1cblxuICBnZXROb3JtYWxzTWF0cml4VW5pZm9ybUxvY2F0aW9uKCkgeyByZXR1cm4gdGhpcy51bmlmb3JtTG9jYXRpb25zLmdldE5vcm1hbHNNYXRyaXhVbmlmb3JtTG9jYXRpb24oKTsgfVxuXG4gIGdldFBvc2l0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uKCkgeyByZXR1cm4gdGhpcy51bmlmb3JtTG9jYXRpb25zLmdldFBvc2l0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uKCk7IH1cblxuICBnZXRSb3RhdGlvbnNNYXRyaXhVbmlmb3JtTG9jYXRpb24oKSB7IHJldHVybiB0aGlzLnVuaWZvcm1Mb2NhdGlvbnMuZ2V0Um90YXRpb25zTWF0cml4VW5pZm9ybUxvY2F0aW9uKCk7IH1cblxuICBnZXRQcm9qZWN0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uKCkgeyByZXR1cm4gdGhpcy51bmlmb3JtTG9jYXRpb25zLmdldFByb2plY3Rpb25NYXRyaXhVbmlmb3JtTG9jYXRpb24oKTsgfVxuXG4gIGdldFZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24oKSB7IHJldHVybiB0aGlzLmF0dHJpYnV0ZUxvY2F0aW9ucy5nZXRWZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uKCk7IH1cblxuICBnZXRWZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVMb2NhdGlvbigpIHsgcmV0dXJuIHRoaXMuYXR0cmlidXRlTG9jYXRpb25zLmdldFZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uKCk7IH1cblxuICBhZGRGYWNldHMoZmFjZXRzKSB7XG4gICAgYWRkKHRoaXMuZmFjZXRzLCBmYWNldHMpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVQcm9ncmFtKHZlcnRleFNoYWRlclNvdXJjZSwgZnJhZ21lbnRTaGFkZXJTb3VyY2UsIGNhbnZhcykge1xuICBjb25zdCB2ZXJ0ZXhTaGFkZXIgPSBjYW52YXMuY3JlYXRlVmVydGV4U2hhZGVyKHZlcnRleFNoYWRlclNvdXJjZSksXG4gICAgICAgIGZyYWdtZW50U2hhZGVyID0gY2FudmFzLmNyZWF0ZUZyYWdtZW50U2hhZGVyKGZyYWdtZW50U2hhZGVyU291cmNlKSxcbiAgICAgICAgcHJvZ3JhbSA9IGNhbnZhcy5jcmVhdGVQcm9ncmFtKHZlcnRleFNoYWRlciwgZnJhZ21lbnRTaGFkZXIpO1xuICBcbiAgcmV0dXJuIHByb2dyYW07XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IGFkZCwgZmxhdHRlbiB9IGZyb20gXCIuLi91dGlsaXRpZXMvYXJyYXlcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUmVuZGVyZXJEYXRhIHtcbiAgY29uc3RydWN0b3IodmVydGV4UG9zaXRpb25zRGF0YSwgdmVydGV4Tm9ybWFsc0RhdGEsIHZlcnRleEluZGV4ZXNEYXRhKSB7XG4gICAgdGhpcy52ZXJ0ZXhQb3NpdGlvbnNEYXRhID0gdmVydGV4UG9zaXRpb25zRGF0YTtcbiAgICB0aGlzLnZlcnRleE5vcm1hbHNEYXRhID0gdmVydGV4Tm9ybWFsc0RhdGE7XG4gICAgdGhpcy52ZXJ0ZXhJbmRleGVzRGF0YSA9IHZlcnRleEluZGV4ZXNEYXRhO1xuICB9XG5cbiAgZ2V0Q291bnQoKSB7XG4gICAgY29uc3QgdmVydGV4SW5kZXhlc0RhdGFMZW5ndGggPSB0aGlzLnZlcnRleEluZGV4ZXNEYXRhLmxlbmd0aCxcbiAgICAgICAgICBjb3VudCA9IHZlcnRleEluZGV4ZXNEYXRhTGVuZ3RoOyAgLy8vXG5cbiAgICByZXR1cm4gY291bnQ7XG4gIH1cbiAgXG4gIGdldFZlcnRleFBvc2l0aW9uc0RhdGEoKSB7XG4gICAgcmV0dXJuIHRoaXMudmVydGV4UG9zaXRpb25zRGF0YTtcbiAgfVxuICBcbiAgZ2V0VmVydGV4Tm9ybWFsc0RhdGEoKSB7XG4gICAgcmV0dXJuIHRoaXMudmVydGV4Tm9ybWFsc0RhdGE7XG4gIH1cbiAgXG4gIGdldFZlcnRleEluZGV4ZXNEYXRhKCkge1xuICAgIHJldHVybiB0aGlzLnZlcnRleEluZGV4ZXNEYXRhO1xuICB9XG5cbiAgYWRkVmVydGV4UG9zaXRpb25zKHZlcnRleFBvc2l0aW9ucykge1xuICAgIGNvbnN0IHZlcnRleFBvc2l0aW9uc0RhdGEgPSBmbGF0dGVuKHZlcnRleFBvc2l0aW9ucyk7XG5cbiAgICBhZGQodGhpcy52ZXJ0ZXhQb3NpdGlvbnNEYXRhLCB2ZXJ0ZXhQb3NpdGlvbnNEYXRhKTtcbiAgfVxuXG4gIGFkZFZlcnRleE5vcm1hbHModmVydGV4Tm9ybWFscykge1xuICAgIGNvbnN0IHZlcnRleE5vcm1hbHNEYXRhID0gZmxhdHRlbih2ZXJ0ZXhOb3JtYWxzKTtcblxuICAgIGFkZCh0aGlzLnZlcnRleE5vcm1hbHNEYXRhLCB2ZXJ0ZXhOb3JtYWxzRGF0YSk7XG4gIH1cblxuICBhZGRWZXJ0ZXhJbmRleGVzKHZlcnRleEluZGV4ZXMpIHtcbiAgICBjb25zdCB2ZXJ0ZXhJbmRleGVzRGF0YSA9IHZlcnRleEluZGV4ZXM7ICAvLy9cblxuICAgIGFkZCh0aGlzLnZlcnRleEluZGV4ZXNEYXRhLCB2ZXJ0ZXhJbmRleGVzRGF0YSk7XG4gIH1cblxuICBzdGF0aWMgZnJvbU5vdGhpbmcoQ2xhc3MsIC4uLnJlbWFpbmluZ0FyZ3VtZW50cykge1xuICAgIGNvbnN0IHZlcnRleFBvc2l0aW9uc0RhdGEgPSBbXSxcbiAgICAgICAgICB2ZXJ0ZXhOb3JtYWxzRGF0YSA9IFtdLFxuICAgICAgICAgIHZlcnRleEluZGV4ZXNEYXRhID0gW10sXG4gICAgICAgICAgcmVuZGVyZXJEYXRhID0gbmV3IENsYXNzKHZlcnRleFBvc2l0aW9uc0RhdGEsIHZlcnRleE5vcm1hbHNEYXRhLCB2ZXJ0ZXhJbmRleGVzRGF0YSwgLi4ucmVtYWluaW5nQXJndW1lbnRzKTtcbiAgICBcbiAgICByZXR1cm4gcmVuZGVyZXJEYXRhO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBSZW5kZXJlckRhdGEgZnJvbSBcIi4uLy4uL3JlbmRlcmVyL2RhdGFcIjtcblxuaW1wb3J0IHsgYWRkLCBmbGF0dGVuIH0gZnJvbSBcIi4uLy4uL3V0aWxpdGllcy9hcnJheVwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb2xvdXJSZW5kZXJlckRhdGEgZXh0ZW5kcyBSZW5kZXJlckRhdGEge1xuICBjb25zdHJ1Y3Rvcih2ZXJ0ZXhQb3NpdGlvbnNEYXRhLCB2ZXJ0ZXhOb3JtYWxzRGF0YSwgdmVydGV4SW5kZXhlc0RhdGEsIHZlcnRleENvbG91cnNEYXRhKSB7XG4gICAgc3VwZXIodmVydGV4UG9zaXRpb25zRGF0YSwgdmVydGV4Tm9ybWFsc0RhdGEsIHZlcnRleEluZGV4ZXNEYXRhKTtcblxuICAgIHRoaXMudmVydGV4Q29sb3Vyc0RhdGEgPSB2ZXJ0ZXhDb2xvdXJzRGF0YTtcbiAgfVxuICBcbiAgZ2V0VmVydGV4Q29sb3Vyc0RhdGEoKSB7XG4gICAgcmV0dXJuIHRoaXMudmVydGV4Q29sb3Vyc0RhdGE7XG4gIH1cblxuICBhZGRWZXJ0ZXhDb2xvdXJzKHZlcnRleENvbG91cnMpIHtcbiAgICBjb25zdCB2ZXJ0ZXhDb2xvdXJzRGF0YSA9IGZsYXR0ZW4odmVydGV4Q29sb3Vycyk7XG5cbiAgICBhZGQodGhpcy52ZXJ0ZXhDb2xvdXJzRGF0YSwgdmVydGV4Q29sb3Vyc0RhdGEpO1xuICB9XG5cbiAgc3RhdGljIGZyb21Ob3RoaW5nKCkgeyBcbiAgICBjb25zdCB2ZXJ0ZXhDb2xvdXJzRGF0YSA9IFtdLFxuICAgICAgICAgIGNvbG91clJlbmRlcmVyRGF0YSA9IFJlbmRlcmVyRGF0YS5mcm9tTm90aGluZyhDb2xvdXJSZW5kZXJlckRhdGEsIHZlcnRleENvbG91cnNEYXRhKTtcbiAgICBcbiAgICByZXR1cm4gY29sb3VyUmVuZGVyZXJEYXRhO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBub3JtYWxzTWF0cml4TmFtZSA9IFwidU5vcm1hbHNNYXRyaXhcIjtcbmV4cG9ydCBjb25zdCB2ZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVOYW1lID0gXCJhVmVydGV4Tm9ybWFsXCI7XG5cbmNvbnN0IGxpZ2h0aW5nU291cmNlID0gbmV3IFN0cmluZyhgXG4gIFxuICAgICAgICB1bmlmb3JtIG1hdDQgJHtub3JtYWxzTWF0cml4TmFtZX07XG5cbiAgICAgICAgYXR0cmlidXRlIHZlYzMgJHt2ZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVOYW1lfTtcblxuICAgICAgICB2ZWMzIGRpcmVjdGlvbmFsTGlnaHRDb2xvdXIgPSB2ZWMzKDEsIDEsIDEpLFxuICAgICAgICAgICAgIGRpcmVjdGlvbmFsVmVjdG9yID0gbm9ybWFsaXplKHZlYzMoMS4wLCAxLjAsIDEuMCkpO1xuICAgICAgICAgIFxuICAgICAgICB2ZWMzIGNhbGN1bGF0ZUxpZ2h0aW5nKCkge1xuICAgICAgICAgIHZlYzQgdHJhbnNmb3JtZWROb3JtYWwgPSAke25vcm1hbHNNYXRyaXhOYW1lfSAqIHZlYzQoJHt2ZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVOYW1lfSwgMS4wKTsgICAgICAgICAgICBcblxuICAgICAgICAgIGZsb2F0IGRpcmVjdGlvbmFsID0gKGRvdCh0cmFuc2Zvcm1lZE5vcm1hbC54eXosIGRpcmVjdGlvbmFsVmVjdG9yKSArIDEuMCkgLyAyLjA7XG4gICAgICAgICAgXG4gICAgICAgICAgdmVjMyBsaWdodGluZyA9IChkaXJlY3Rpb25hbExpZ2h0Q29sb3VyICogZGlyZWN0aW9uYWwpO1xuICAgICAgICAgIFxuICAgICAgICAgIHJldHVybiBsaWdodGluZztcbiAgICAgICAgfVxuXG4gICAgICBgKTtcblxuZXhwb3J0IGRlZmF1bHQgbGlnaHRpbmdTb3VyY2U7IiwgIlwidXNlIHN0cmljdFwiO1xuXG5leHBvcnQgY29uc3Qgb2Zmc2V0c01hdHJpeE5hbWUgPSBcInVPZmZzZXRzTWF0cml4XCI7XG5leHBvcnQgY29uc3QgcG9zaXRpb25NYXRyaXhOYW1lID0gXCJ1UG9zaXRpb25NYXRyaXhcIjtcbmV4cG9ydCBjb25zdCByb3RhdGlvbnNNYXRyaXhOYW1lID0gXCJ1Um90YXRpb25zTWF0cml4XCI7XG5leHBvcnQgY29uc3QgcHJvamVjdGlvbk1hdHJpeE5hbWUgPSBcInVQZXJzcGVjdGl2ZU1hdHJpeFwiO1xuZXhwb3J0IGNvbnN0IHZlcnRleFBvc2l0aW9uQXR0cmlidXRlTmFtZSA9IFwiYVZlcnRleFBvc2l0aW9uXCI7XG5cbmNvbnN0IHBvc2l0aW9uU291cmNlID0gbmV3IFN0cmluZyhgXG4gIFxuICAgICAgICB1bmlmb3JtIG1hdDQgJHtvZmZzZXRzTWF0cml4TmFtZX0sXG4gICAgICAgICAgICAgICAgICAgICAke3JvdGF0aW9uc01hdHJpeE5hbWV9LFxuICAgICAgICAgICAgICAgICAgICAgJHtwb3NpdGlvbk1hdHJpeE5hbWV9LFxuICAgICAgICAgICAgICAgICAgICAgJHtwcm9qZWN0aW9uTWF0cml4TmFtZX07XG4gICAgICAgIFxuICAgICAgICBhdHRyaWJ1dGUgdmVjNCAke3ZlcnRleFBvc2l0aW9uQXR0cmlidXRlTmFtZX07XG5cbiAgICAgICAgdmVjNCBjYWxjdWxhdGVQb3NpdGlvbigpIHtcbiAgICAgICAgICB2ZWM0IHBvc2l0aW9uID0gJHtwcm9qZWN0aW9uTWF0cml4TmFtZX0gKiAke3Bvc2l0aW9uTWF0cml4TmFtZX0gKiAke3JvdGF0aW9uc01hdHJpeE5hbWV9ICogJHtvZmZzZXRzTWF0cml4TmFtZX0gKiAke3ZlcnRleFBvc2l0aW9uQXR0cmlidXRlTmFtZX07XG4gICAgICAgICAgXG4gICAgICAgICAgcmV0dXJuIHBvc2l0aW9uO1xuICAgICAgICB9XG4gICAgICAgIFxuICAgICAgYCk7XG5cbmV4cG9ydCBkZWZhdWx0IHBvc2l0aW9uU291cmNlO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgbGlnaHRpbmdTb3VyY2UgZnJvbSBcIi4uLy4uL3NvdXJjZS9saWdodGluZ1wiO1xuaW1wb3J0IHBvc2l0aW9uU291cmNlIGZyb20gXCIuLi8uLi9zb3VyY2UvcG9zaXRpb25cIjtcblxuZXhwb3J0IGNvbnN0IHZlcnRleENvbG91ckF0dHJpYnV0ZU5hbWUgPSBcImFWZXJ0ZXhDb2xvdXJcIlxuXG5jb25zdCB2ZXJ0ZXhTaGFkZXJTb3VyY2UgPSBuZXcgU3RyaW5nKGBcbiAgICBcbiAgICAgICAgYXR0cmlidXRlIHZlYzQgJHt2ZXJ0ZXhDb2xvdXJBdHRyaWJ1dGVOYW1lfTtcblxuICAgICAgICAke2xpZ2h0aW5nU291cmNlfVxuICAgICAgXG4gICAgICAgICR7cG9zaXRpb25Tb3VyY2V9XG4gICAgXG4gICAgICAgIHZhcnlpbmcgaGlnaHAgdmVjMyB2TGlnaHRpbmc7XG4gICAgICAgIFxuICAgICAgICB2YXJ5aW5nIGxvd3AgdmVjNCB2Q29sb3VyO1xuICAgICAgICBcbiAgICAgICAgdm9pZCBtYWluKCkge1xuICAgICAgICAgIHZMaWdodGluZyA9IGNhbGN1bGF0ZUxpZ2h0aW5nKCk7XG5cbiAgICAgICAgICBnbF9Qb3NpdGlvbiA9IGNhbGN1bGF0ZVBvc2l0aW9uKCk7XG5cbiAgICAgICAgICB2Q29sb3VyID0gJHt2ZXJ0ZXhDb2xvdXJBdHRyaWJ1dGVOYW1lfTsgICAgICAgICAgICAgICAgICAgIFxuICAgICAgICB9XG4gICAgICAgIFxuICAgICAgYCk7XG5cbmV4cG9ydCBkZWZhdWx0IHZlcnRleFNoYWRlclNvdXJjZTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuY29uc3QgZnJhZ21lbnRTaGFkZXJTb3VyY2UgPSBuZXcgU3RyaW5nKGBcbiAgICAgICAgXG4gICAgICAgIHZhcnlpbmcgbG93cCB2ZWM0IHZDb2xvdXI7XG4gICAgICAgICAgICAgIFxuICAgICAgICB2YXJ5aW5nIGhpZ2hwIHZlYzMgdkxpZ2h0aW5nO1xuXG4gICAgICAgIHZvaWQgbWFpbigpIHtcbiAgICAgICAgICBnbF9GcmFnQ29sb3IgPSB2ZWM0KHZDb2xvdXIucmdiICogdkxpZ2h0aW5nLCB2Q29sb3VyLmEpO1xuICAgICAgICB9XG4gICAgICAgIFxuICAgICAgYCk7XG5cbmV4cG9ydCBkZWZhdWx0IGZyYWdtZW50U2hhZGVyU291cmNlO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5jb25zdCB2ZXJ0ZXhOb3JtYWxDb21wb25lbnRzID0gMyxcbiAgICAgIHZlcnRleFBvc2l0aW9uQ29tcG9uZW50cyA9IDM7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFJlbmRlcmVyQnVmZmVycyB7XG4gIGNvbnN0cnVjdG9yKHZlcnRleFBvc2l0aW9uc0J1ZmZlciwgdmVydGV4Tm9ybWFsc0J1ZmZlciwgdmVydGV4SW5kZXhlc0VsZW1lbnRCdWZmZXIpIHtcbiAgICB0aGlzLnZlcnRleFBvc2l0aW9uc0J1ZmZlciA9IHZlcnRleFBvc2l0aW9uc0J1ZmZlcjtcbiAgICB0aGlzLnZlcnRleE5vcm1hbHNCdWZmZXIgPSB2ZXJ0ZXhOb3JtYWxzQnVmZmVyO1xuICAgIHRoaXMudmVydGV4SW5kZXhlc0VsZW1lbnRCdWZmZXIgPSB2ZXJ0ZXhJbmRleGVzRWxlbWVudEJ1ZmZlcjtcbiAgfVxuXG4gIGNyZWF0ZVZlcnRleFBvc2l0aW9uc0J1ZmZlcih2ZXJ0ZXhQb3NpdGlvbnNEYXRhLCBjYW52YXMpIHtcbiAgICB0aGlzLnZlcnRleFBvc2l0aW9uc0J1ZmZlciA9IGNhbnZhcy5jcmVhdGVCdWZmZXIodmVydGV4UG9zaXRpb25zRGF0YSk7XG4gIH1cblxuICBjcmVhdGVWZXJ0ZXhOb3JtYWxzQnVmZmVyKHZlcnRleE5vcm1hbHNEYXRhLCBjYW52YXMpIHtcbiAgICB0aGlzLnZlcnRleE5vcm1hbHNCdWZmZXIgPSBjYW52YXMuY3JlYXRlQnVmZmVyKHZlcnRleE5vcm1hbHNEYXRhKTtcbiAgfVxuXG4gIGNyZWF0ZVZlcnRleEluZGV4ZXNFbGVtZW50QnVmZmVyKHZlcnRleEluZGV4ZXNEYXRhLCBjYW52YXMpIHtcbiAgICB0aGlzLnZlcnRleEluZGV4ZXNFbGVtZW50QnVmZmVyID0gY2FudmFzLmNyZWF0ZUVsZW1lbnRCdWZmZXIodmVydGV4SW5kZXhlc0RhdGEpO1xuICB9XG5cbiAgYmluZFZlcnRleE5vcm1hbHNCdWZmZXIodmVydGV4Tm9ybWFsQXR0cmlidXRlTG9jYXRpb24sIGNhbnZhcykge1xuICAgIGNhbnZhcy5iaW5kQnVmZmVyKHRoaXMudmVydGV4Tm9ybWFsc0J1ZmZlciwgdmVydGV4Tm9ybWFsQXR0cmlidXRlTG9jYXRpb24sIHZlcnRleE5vcm1hbENvbXBvbmVudHMpO1xuICB9XG5cbiAgYmluZFZlcnRleFBvc2l0aW9uc0J1ZmZlcih2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uLCBjYW52YXMpIHtcbiAgICBjYW52YXMuYmluZEJ1ZmZlcih0aGlzLnZlcnRleFBvc2l0aW9uc0J1ZmZlciwgdmVydGV4UG9zaXRpb25BdHRyaWJ1dGVMb2NhdGlvbiwgdmVydGV4UG9zaXRpb25Db21wb25lbnRzKTtcbiAgfVxuXG4gIGJpbmRWZXJ0ZXhJbmRleGVzRWxlbWVudEJ1ZmZlcihjYW52YXMpIHtcbiAgICBjYW52YXMuYmluZEVsZW1lbnRCdWZmZXIodGhpcy52ZXJ0ZXhJbmRleGVzRWxlbWVudEJ1ZmZlcik7XG4gIH1cblxuICBjcmVhdGVCdWZmZXJzKHZlcnRleFBvc2l0aW9uc0RhdGEsIHZlcnRleE5vcm1hbHNEYXRhLCB2ZXJ0ZXhJbmRleGVzRGF0YSwgY2FudmFzKSB7XG4gICAgdGhpcy5jcmVhdGVWZXJ0ZXhQb3NpdGlvbnNCdWZmZXIodmVydGV4UG9zaXRpb25zRGF0YSwgY2FudmFzKTtcbiAgICB0aGlzLmNyZWF0ZVZlcnRleE5vcm1hbHNCdWZmZXIodmVydGV4Tm9ybWFsc0RhdGEsIGNhbnZhcyk7XG4gICAgdGhpcy5jcmVhdGVWZXJ0ZXhJbmRleGVzRWxlbWVudEJ1ZmZlcih2ZXJ0ZXhJbmRleGVzRGF0YSwgY2FudmFzKTtcbiAgfVxuXG4gIGJpbmRCdWZmZXJzKHZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uLCB2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uLCBjYW52YXMpIHtcbiAgICB0aGlzLmJpbmRWZXJ0ZXhOb3JtYWxzQnVmZmVyKHZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uLCBjYW52YXMpO1xuICAgIHRoaXMuYmluZFZlcnRleFBvc2l0aW9uc0J1ZmZlcih2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uLCBjYW52YXMpO1xuICAgIHRoaXMuYmluZFZlcnRleEluZGV4ZXNFbGVtZW50QnVmZmVyKGNhbnZhcyk7XG4gIH1cblxuICBzdGF0aWMgZnJvbU5vdGhpbmcoQ2xhc3MsIC4uLnJlbWFpbmluZ0FyZ3VtZW50cykge1xuICAgIGNvbnN0IHZlcnRleFBvc2l0aW9uc0J1ZmZlciA9IG51bGwsIC8vL1xuICAgICAgICAgIHZlcnRleE5vcm1hbHNCdWZmZXIgPSBudWxsLCAvLy9cbiAgICAgICAgICB2ZXJ0ZXhJbmRleGVzRWxlbWVudEJ1ZmZlciA9IG51bGwsICAvLy9cbiAgICAgICAgICByZW5kZXJlckJ1ZmZlcnMgPSBuZXcgQ2xhc3ModmVydGV4UG9zaXRpb25zQnVmZmVyLCB2ZXJ0ZXhOb3JtYWxzQnVmZmVyLCB2ZXJ0ZXhJbmRleGVzRWxlbWVudEJ1ZmZlciwgLi4ucmVtYWluaW5nQXJndW1lbnRzKTtcblxuICAgIHJldHVybiByZW5kZXJlckJ1ZmZlcnM7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFJlbmRlcmVyQnVmZmVycyBmcm9tIFwiLi4vLi4vcmVuZGVyZXIvYnVmZmVyc1wiO1xuXG5jb25zdCB2ZXJ0ZXhDb2xvdXJDb21wb25lbnRzID0gNDtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ29sb3VyUmVuZGVyZXJCdWZmZXJzIGV4dGVuZHMgUmVuZGVyZXJCdWZmZXJzIHtcbiAgY29uc3RydWN0b3IodmVydGV4UG9zaXRpb25zQnVmZmVyLCB2ZXJ0ZXhOb3JtYWxzQnVmZmVyLCB2ZXJ0ZXhJbmRleGVzRWxlbWVudEJ1ZmZlciwgdmVydGV4Q29sb3Vyc0J1ZmZlcikge1xuICAgIHN1cGVyKHZlcnRleFBvc2l0aW9uc0J1ZmZlciwgdmVydGV4Tm9ybWFsc0J1ZmZlciwgdmVydGV4SW5kZXhlc0VsZW1lbnRCdWZmZXIpO1xuXG4gICAgdGhpcy52ZXJ0ZXhDb2xvdXJzQnVmZmVyID0gdmVydGV4Q29sb3Vyc0J1ZmZlcjtcbiAgfVxuXG4gIGNyZWF0ZVZlcnRleENvbG91cnNCdWZmZXIodmVydGV4Q29sb3Vyc0RhdGEsIGNhbnZhcykge1xuICAgIHRoaXMudmVydGV4Q29sb3Vyc0J1ZmZlciA9IGNhbnZhcy5jcmVhdGVCdWZmZXIodmVydGV4Q29sb3Vyc0RhdGEpO1xuICB9XG5cbiAgYmluZFZlcnRleENvbG91cnNCdWZmZXIodmVydGV4Q29sb3VyQXR0cmlidXRlTG9jYXRpb24sIGNhbnZhcykge1xuICAgIGNhbnZhcy5iaW5kQnVmZmVyKHRoaXMudmVydGV4Q29sb3Vyc0J1ZmZlciwgdmVydGV4Q29sb3VyQXR0cmlidXRlTG9jYXRpb24sIHZlcnRleENvbG91ckNvbXBvbmVudHMpO1xuICB9XG5cbiAgY3JlYXRlQnVmZmVycyh2ZXJ0ZXhQb3NpdGlvbnNEYXRhLCB2ZXJ0ZXhOb3JtYWxzRGF0YSwgdmVydGV4SW5kZXhlc0RhdGEsIHZlcnRleENvbG91cnNEYXRhLCBjYW52YXMpIHtcbiAgICBzdXBlci5jcmVhdGVCdWZmZXJzKHZlcnRleFBvc2l0aW9uc0RhdGEsIHZlcnRleE5vcm1hbHNEYXRhLCB2ZXJ0ZXhJbmRleGVzRGF0YSwgY2FudmFzKTtcblxuICAgIHRoaXMuY3JlYXRlVmVydGV4Q29sb3Vyc0J1ZmZlcih2ZXJ0ZXhDb2xvdXJzRGF0YSwgY2FudmFzKTtcbiAgfVxuXG4gIGJpbmRCdWZmZXJzKHZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uLCB2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uLCB2ZXJ0ZXhDb2xvdXJBdHRyaWJ1dGVMb2NhdGlvbiwgY2FudmFzKSB7XG4gICAgc3VwZXIuYmluZEJ1ZmZlcnModmVydGV4Tm9ybWFsQXR0cmlidXRlTG9jYXRpb24sIHZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24sIGNhbnZhcyk7XG5cbiAgICB0aGlzLmJpbmRWZXJ0ZXhDb2xvdXJzQnVmZmVyKHZlcnRleENvbG91ckF0dHJpYnV0ZUxvY2F0aW9uLCBjYW52YXMpO1xuICB9XG5cbiAgc3RhdGljIGZyb21Ob3RoaW5nKCkge1xuICAgIGNvbnN0IHZlcnRleENvbG91cnNCdWZmZXIgPSBudWxsLCAvLy9cbiAgICAgICAgICBjb2xvdXJSZW5kZXJlckJ1ZmZlcnMgPSBSZW5kZXJlckJ1ZmZlcnMuZnJvbU5vdGhpbmcoQ29sb3VyUmVuZGVyZXJCdWZmZXJzLCB2ZXJ0ZXhDb2xvdXJzQnVmZmVyKTtcbiAgICBcbiAgICByZXR1cm4gY29sb3VyUmVuZGVyZXJCdWZmZXJzO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IG5vcm1hbHNNYXRyaXhOYW1lIH0gZnJvbSBcIi4uL3NvdXJjZS9saWdodGluZ1wiO1xuXG5pbXBvcnQgeyBvZmZzZXRzTWF0cml4TmFtZSwgcm90YXRpb25zTWF0cml4TmFtZSwgcG9zaXRpb25NYXRyaXhOYW1lLCBwcm9qZWN0aW9uTWF0cml4TmFtZSB9IGZyb20gXCIuLi9zb3VyY2UvcG9zaXRpb25cIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVW5pZm9ybUxvY2F0aW9ucyB7XG4gIGNvbnN0cnVjdG9yKG9mZnNldHNNYXRyaXhVbmlmb3JtTG9jYXRpb24sIG5vcm1hbHNNYXRyaXhVbmlmb3JtTG9jYXRpb24sIHBvc2l0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uLCByb3RhdGlvbnNNYXRyaXhVbmlmb3JtTG9jYXRpb24sIHByb2plY3Rpb25NYXRyaXhVbmlmb3JtTG9jYXRpb24pIHtcbiAgICB0aGlzLm9mZnNldHNNYXRyaXhVbmlmb3JtTG9jYXRpb24gPSBvZmZzZXRzTWF0cml4VW5pZm9ybUxvY2F0aW9uO1xuICAgIHRoaXMubm9ybWFsc01hdHJpeFVuaWZvcm1Mb2NhdGlvbiA9IG5vcm1hbHNNYXRyaXhVbmlmb3JtTG9jYXRpb247XG4gICAgdGhpcy5wb3NpdGlvbk1hdHJpeFVuaWZvcm1Mb2NhdGlvbiA9IHBvc2l0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uO1xuICAgIHRoaXMucm90YXRpb25zTWF0cml4VW5pZm9ybUxvY2F0aW9uID0gcm90YXRpb25zTWF0cml4VW5pZm9ybUxvY2F0aW9uO1xuICAgIHRoaXMucHJvamVjdGlvbk1hdHJpeFVuaWZvcm1Mb2NhdGlvbiA9IHByb2plY3Rpb25NYXRyaXhVbmlmb3JtTG9jYXRpb247XG4gIH1cblxuICBnZXRPZmZzZXRzTWF0cml4VW5pZm9ybUxvY2F0aW9uKCkge1xuICAgIHJldHVybiB0aGlzLm9mZnNldHNNYXRyaXhVbmlmb3JtTG9jYXRpb247XG4gIH1cblxuICBnZXROb3JtYWxzTWF0cml4VW5pZm9ybUxvY2F0aW9uKCkge1xuICAgIHJldHVybiB0aGlzLm5vcm1hbHNNYXRyaXhVbmlmb3JtTG9jYXRpb247XG4gIH1cblxuICBnZXRQb3NpdGlvbk1hdHJpeFVuaWZvcm1Mb2NhdGlvbigpIHtcbiAgICByZXR1cm4gdGhpcy5wb3NpdGlvbk1hdHJpeFVuaWZvcm1Mb2NhdGlvbjtcbiAgfVxuXG4gIGdldFJvdGF0aW9uc01hdHJpeFVuaWZvcm1Mb2NhdGlvbigpIHtcbiAgICByZXR1cm4gdGhpcy5yb3RhdGlvbnNNYXRyaXhVbmlmb3JtTG9jYXRpb247XG4gIH1cblxuICBnZXRQcm9qZWN0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uKCkge1xuICAgIHJldHVybiB0aGlzLnByb2plY3Rpb25NYXRyaXhVbmlmb3JtTG9jYXRpb247XG4gIH1cblxuICBzdGF0aWMgZnJvbVByb2dyYW0oQ2xhc3MsIHByb2dyYW0sIGNhbnZhcywgLi4ucmVtYWluaW5nQXJndW1lbnRzKSB7XG4gICAgY29uc3Qgb2Zmc2V0c01hdHJpeFVuaWZvcm1Mb2NhdGlvbiA9IGNhbnZhcy5nZXRVbmlmb3JtTG9jYXRpb24ocHJvZ3JhbSwgb2Zmc2V0c01hdHJpeE5hbWUpLFxuICAgICAgICAgIG5vcm1hbHNNYXRyaXhVbmlmb3JtTG9jYXRpb24gPSBjYW52YXMuZ2V0VW5pZm9ybUxvY2F0aW9uKHByb2dyYW0sIG5vcm1hbHNNYXRyaXhOYW1lKSxcbiAgICAgICAgICBwb3NpdGlvbk1hdHJpeFVuaWZvcm1Mb2NhdGlvbiA9IGNhbnZhcy5nZXRVbmlmb3JtTG9jYXRpb24ocHJvZ3JhbSwgcG9zaXRpb25NYXRyaXhOYW1lKSxcbiAgICAgICAgICByb3RhdGlvbnNNYXRyaXhVbmlmb3JtTG9jYXRpb24gPSBjYW52YXMuZ2V0VW5pZm9ybUxvY2F0aW9uKHByb2dyYW0sIHJvdGF0aW9uc01hdHJpeE5hbWUpLFxuICAgICAgICAgIHByb2plY3Rpb25NYXRyaXhVbmlmb3JtTG9jYXRpb24gPSBjYW52YXMuZ2V0VW5pZm9ybUxvY2F0aW9uKHByb2dyYW0sIHByb2plY3Rpb25NYXRyaXhOYW1lKSxcbiAgICAgICAgICB1bmlmb3JtTG9jYXRpb25zID0gbmV3IENsYXNzKG9mZnNldHNNYXRyaXhVbmlmb3JtTG9jYXRpb24sIG5vcm1hbHNNYXRyaXhVbmlmb3JtTG9jYXRpb24sIHBvc2l0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uLCByb3RhdGlvbnNNYXRyaXhVbmlmb3JtTG9jYXRpb24sIHByb2plY3Rpb25NYXRyaXhVbmlmb3JtTG9jYXRpb24sIC4uLnJlbWFpbmluZ0FyZ3VtZW50cyk7XG4gICAgXG4gICAgcmV0dXJuIHVuaWZvcm1Mb2NhdGlvbnM7ICAgICAgIFxuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBVbmlmb3JtTG9jYXRpb25zIGZyb20gXCIuLi8uLi9sb2NhdGlvbnMvdW5pZm9ybVwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb2xvdXJVbmlmb3JtTG9jYXRpb25zIGV4dGVuZHMgVW5pZm9ybUxvY2F0aW9ucyB7XG4gIHN0YXRpYyBmcm9tUHJvZ3JhbShwcm9ncmFtLCBjYW52YXMpIHsgcmV0dXJuIFVuaWZvcm1Mb2NhdGlvbnMuZnJvbVByb2dyYW0oQ29sb3VyVW5pZm9ybUxvY2F0aW9ucywgcHJvZ3JhbSwgY2FudmFzKTsgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyB2ZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVOYW1lIH0gZnJvbSBcIi4uL3NvdXJjZS9saWdodGluZ1wiO1xuaW1wb3J0IHsgdmVydGV4UG9zaXRpb25BdHRyaWJ1dGVOYW1lIH0gZnJvbSBcIi4uL3NvdXJjZS9wb3NpdGlvblwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBBdHRyaWJ1dGVMb2NhdGlvbnMge1xuICBjb25zdHJ1Y3Rvcih2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uLCB2ZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVMb2NhdGlvbikge1xuICAgIHRoaXMudmVydGV4UG9zaXRpb25BdHRyaWJ1dGVMb2NhdGlvbiA9IHZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb247XG4gICAgdGhpcy52ZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVMb2NhdGlvbiA9IHZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uO1xuICB9XG4gIFxuICBnZXRWZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uKCkge1xuICAgIHJldHVybiB0aGlzLnZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb247XG4gIH1cbiAgXG4gIGdldFZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uKCkge1xuICAgIHJldHVybiB0aGlzLnZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uO1xuICB9XG4gIFxuICBzdGF0aWMgZnJvbVByb2dyYW0oQ2xhc3MsIHByb2dyYW0sIGNhbnZhcywgLi4ucmVtYWluaW5nQXJndW1lbnRzKSB7XG4gICAgY29uc3QgdmVydGV4UG9zaXRpb25BdHRyaWJ1dGVMb2NhdGlvbiA9IGNhbnZhcy5nZXRBdHRyaWJ1dGVMb2NhdGlvbihwcm9ncmFtLCB2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZU5hbWUpLFxuICAgICAgICAgIHZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uID0gY2FudmFzLmdldEF0dHJpYnV0ZUxvY2F0aW9uKHByb2dyYW0sIHZlcnRleE5vcm1hbEF0dHJpYnV0ZU5hbWUpLFxuICAgICAgICAgIGF0dHJpYnV0ZUxvY2F0aW9ucyA9IG5ldyBDbGFzcyh2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uLCB2ZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVMb2NhdGlvbiwgLi4ucmVtYWluaW5nQXJndW1lbnRzKTtcblxuICAgIHJldHVybiBhdHRyaWJ1dGVMb2NhdGlvbnM7XG4gIH0gIFxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgQXR0cmlidXRlTG9jYXRpb25zIGZyb20gXCIuLi8uLi9sb2NhdGlvbnMvYXR0cmlidXRlXCI7XG5cbmltcG9ydCB7IHZlcnRleENvbG91ckF0dHJpYnV0ZU5hbWUgfSBmcm9tIFwiLi4vLi4vc291cmNlL2NvbG91ci92ZXJ0ZXhTaGFkZXJcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ29sb3VyQXR0cmlidXRlTG9jYXRpb25zIGV4dGVuZHMgQXR0cmlidXRlTG9jYXRpb25zIHtcbiAgY29uc3RydWN0b3IodmVydGV4UG9zaXRpb25BdHRyaWJ1dGVMb2NhdGlvbiwgdmVydGV4Tm9ybWFsQXR0cmlidXRlTG9jYXRpb24sIHZlcnRleENvbG91ckF0dHJpYnV0ZUxvY2F0aW9uKSB7XG4gICAgc3VwZXIodmVydGV4UG9zaXRpb25BdHRyaWJ1dGVMb2NhdGlvbiwgdmVydGV4Tm9ybWFsQXR0cmlidXRlTG9jYXRpb24pO1xuXG4gICAgdGhpcy52ZXJ0ZXhDb2xvdXJBdHRyaWJ1dGVMb2NhdGlvbiA9IHZlcnRleENvbG91ckF0dHJpYnV0ZUxvY2F0aW9uO1xuICB9XG5cbiAgZ2V0VmVydGV4Q29sb3VyQXR0cmlidXRlTG9jYXRpb24oKSB7XG4gICAgcmV0dXJuIHRoaXMudmVydGV4Q29sb3VyQXR0cmlidXRlTG9jYXRpb247XG4gIH1cbiAgXG4gIHN0YXRpYyBmcm9tUHJvZ3JhbShwcm9ncmFtLCBjYW52YXMpIHtcbiAgICBjb25zdCB2ZXJ0ZXhDb2xvdXJBdHRyaWJ1dGVMb2NhdGlvbiA9IGNhbnZhcy5nZXRBdHRyaWJ1dGVMb2NhdGlvbihwcm9ncmFtLCB2ZXJ0ZXhDb2xvdXJBdHRyaWJ1dGVOYW1lKSxcbiAgICAgICAgICBjb2xvdXJBdHRyaWJ1dGVMb2NhdGlvbnMgPSBBdHRyaWJ1dGVMb2NhdGlvbnMuZnJvbVByb2dyYW0oQ29sb3VyQXR0cmlidXRlTG9jYXRpb25zLCBwcm9ncmFtLCBjYW52YXMsIHZlcnRleENvbG91ckF0dHJpYnV0ZUxvY2F0aW9uKTtcblxuICAgIHJldHVybiBjb2xvdXJBdHRyaWJ1dGVMb2NhdGlvbnM7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFJlbmRlcmVyIGZyb20gXCIuLi9yZW5kZXJlclwiO1xuaW1wb3J0IENvbG91clJlbmRlcmVyRGF0YSBmcm9tIFwiLi4vcmVuZGVyZXIvZGF0YS9jb2xvdXJcIjtcbmltcG9ydCB2ZXJ0ZXhTaGFkZXJTb3VyY2UgZnJvbSBcIi4vc291cmNlL2NvbG91ci92ZXJ0ZXhTaGFkZXJcIjtcbmltcG9ydCBmcmFnbWVudFNoYWRlclNvdXJjZSBmcm9tIFwiLi9zb3VyY2UvY29sb3VyL2ZyYWdtZW50U2hhZGVyXCI7XG5pbXBvcnQgQ29sb3VyUmVuZGVyZXJCdWZmZXJzIGZyb20gXCIuLi9yZW5kZXJlci9idWZmZXJzL2NvbG91clwiO1xuaW1wb3J0IENvbG91clVuaWZvcm1Mb2NhdGlvbnMgZnJvbSBcIi4vbG9jYXRpb25zL2NvbG91ci91bmlmb3JtXCI7XG5pbXBvcnQgQ29sb3VyQXR0cmlidXRlTG9jYXRpb25zIGZyb20gXCIuL2xvY2F0aW9ucy9jb2xvdXIvYXR0cmlidXRlXCI7XG5cbmltcG9ydCB7IGFkZCB9IGZyb20gXCIuLi91dGlsaXRpZXMvYXJyYXlcIjtcbmltcG9ydCB7IGNyZWF0ZVByb2dyYW0gfSBmcm9tIFwiLi4vcmVuZGVyZXJcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgQ29sb3VyUmVuZGVyZXIgZXh0ZW5kcyBSZW5kZXJlciB7XG4gIGdldFZlcnRleENvbG91ckF0dHJpYnV0ZUxvY2F0aW9uKCkge1xuICAgIGNvbnN0IGF0dHJpYnV0ZUxvY2F0aW9ucyA9IHRoaXMuZ2V0QXR0cmlidXRlTG9jYXRpb25zKCksXG4gICAgICAgICAgdmVydGV4Q29sb3VyQXR0cmlidXRlTG9jYXRpb24gPSBhdHRyaWJ1dGVMb2NhdGlvbnMuZ2V0VmVydGV4Q29sb3VyQXR0cmlidXRlTG9jYXRpb24oKTtcblxuICAgIHJldHVybiB2ZXJ0ZXhDb2xvdXJBdHRyaWJ1dGVMb2NhdGlvbjtcbiAgfVxuXG4gIGNyZWF0ZUJ1ZmZlcnMoY2FudmFzKSB7XG4gICAgY29uc3QgZmFjZXRzID0gdGhpcy5nZXRGYWNldHMoKSxcbiAgICAgICAgICB2ZXJ0ZXhJbmRleGVzID0gW10sXG4gICAgICAgICAgdmVydGV4Tm9ybWFscyA9IFtdLFxuICAgICAgICAgIHZlcnRleFBvc2l0aW9ucyA9IFtdLFxuICAgICAgICAgIHZlcnRleENvbG91cnMgPSBbXTtcblxuICAgIGZhY2V0cy5mb3JFYWNoKChmYWNldCwgaW5kZXgpID0+IHtcbiAgICAgIGNvbnN0IGNvbG91cmVkRmFjZXQgPSBmYWNldCwgIC8vL1xuICAgICAgICAgICAgZmFjZXRWZXJ0ZXhJbmRleGVzID0gZmFjZXQuZ2V0VmVydGV4SW5kZXhlcyhpbmRleCksXG4gICAgICAgICAgICBmYWNldFZlcnRleE5vcm1hbHMgPSBmYWNldC5nZXRWZXJ0ZXhOb3JtYWxzKCksXG4gICAgICAgICAgICBmYWNldFZlcnRleFBvc2l0aW9ucyA9IGZhY2V0LmdldFZlcnRleFBvc2l0aW9ucygpLFxuICAgICAgICAgICAgY29sb3VyZWRGYWNldFZlcnRleENvbG91cnMgPSBjb2xvdXJlZEZhY2V0LmdldFZlcnRleENvbG91cnMoKTtcblxuICAgICAgYWRkKHZlcnRleEluZGV4ZXMsIGZhY2V0VmVydGV4SW5kZXhlcyk7XG4gICAgICBhZGQodmVydGV4Tm9ybWFscywgZmFjZXRWZXJ0ZXhOb3JtYWxzKTtcbiAgICAgIGFkZCh2ZXJ0ZXhQb3NpdGlvbnMsIGZhY2V0VmVydGV4UG9zaXRpb25zKTtcbiAgICAgIGFkZCh2ZXJ0ZXhDb2xvdXJzLCBjb2xvdXJlZEZhY2V0VmVydGV4Q29sb3Vycyk7XG4gICAgfSk7XG5cbiAgICBjb25zdCByZW5kZXJlckRhdGEgPSB0aGlzLmdldFJlbmRlcmVyRGF0YSgpO1xuXG4gICAgcmVuZGVyZXJEYXRhLmFkZFZlcnRleEluZGV4ZXModmVydGV4SW5kZXhlcyk7XG4gICAgcmVuZGVyZXJEYXRhLmFkZFZlcnRleE5vcm1hbHModmVydGV4Tm9ybWFscyk7XG4gICAgcmVuZGVyZXJEYXRhLmFkZFZlcnRleENvbG91cnModmVydGV4Q29sb3Vycyk7XG4gICAgcmVuZGVyZXJEYXRhLmFkZFZlcnRleFBvc2l0aW9ucyh2ZXJ0ZXhQb3NpdGlvbnMpO1xuXG4gICAgY29uc3QgcmVuZGVyZXJCdWZmZXJzID0gdGhpcy5nZXRSZW5kZXJlckJ1ZmZlcnMoKSxcbiAgICAgICAgICB2ZXJ0ZXhQb3NpdGlvbnNEYXRhID0gcmVuZGVyZXJEYXRhLmdldFZlcnRleFBvc2l0aW9uc0RhdGEoKSxcbiAgICAgICAgICB2ZXJ0ZXhOb3JtYWxzRGF0YSA9IHJlbmRlcmVyRGF0YS5nZXRWZXJ0ZXhOb3JtYWxzRGF0YSgpLFxuICAgICAgICAgIHZlcnRleEluZGV4ZXNEYXRhID0gcmVuZGVyZXJEYXRhLmdldFZlcnRleEluZGV4ZXNEYXRhKCksXG4gICAgICAgICAgdmVydGV4Q29sb3Vyc0RhdGEgPSByZW5kZXJlckRhdGEuZ2V0VmVydGV4Q29sb3Vyc0RhdGEoKTtcblxuICAgIHJlbmRlcmVyQnVmZmVycy5jcmVhdGVCdWZmZXJzKHZlcnRleFBvc2l0aW9uc0RhdGEsIHZlcnRleE5vcm1hbHNEYXRhLCB2ZXJ0ZXhJbmRleGVzRGF0YSwgdmVydGV4Q29sb3Vyc0RhdGEsIGNhbnZhcyk7XG4gIH1cblxuICBiaW5kQnVmZmVycyhjYW52YXMpIHtcbiAgICBjb25zdCByZW5kZXJlckJ1ZmZlcnMgPSB0aGlzLmdldFJlbmRlcmVyQnVmZmVycygpLFxuICAgICAgICAgIHZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uID0gdGhpcy5nZXRWZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVMb2NhdGlvbigpLFxuICAgICAgICAgIHZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24gPSB0aGlzLmdldFZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24oKSxcbiAgICAgICAgICB2ZXJ0ZXhDb2xvdXJBdHRyaWJ1dGVMb2NhdGlvbiA9IHRoaXMuZ2V0VmVydGV4Q29sb3VyQXR0cmlidXRlTG9jYXRpb24oKTtcbiAgICBcbiAgICByZW5kZXJlckJ1ZmZlcnMuYmluZEJ1ZmZlcnModmVydGV4Tm9ybWFsQXR0cmlidXRlTG9jYXRpb24sIHZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24sIHZlcnRleENvbG91ckF0dHJpYnV0ZUxvY2F0aW9uLCBjYW52YXMpO1xuICB9XG5cbiAgcmVuZGVyKG9mZnNldHNNYXRyaXgsIG5vcm1hbHNNYXRyaXgsIHBvc2l0aW9uTWF0cml4LCByb3RhdGlvbnNNYXRyaXgsIHByb2plY3Rpb25NYXRyaXgsIGNhbnZhcykge1xuICAgIGNvbnN0IHByb2dyYW0gPSB0aGlzLmdldFByb2dyYW0oKTtcblxuICAgIGNhbnZhcy51c2VQcm9ncmFtKHByb2dyYW0pO1xuXG4gICAgdGhpcy5iaW5kQnVmZmVycyhjYW52YXMpO1xuXG4gICAgY29uc3QgcmVuZGVyZXIgPSB0aGlzOyAgLy8vXG5cbiAgICBjYW52YXMucmVuZGVyKHJlbmRlcmVyLCBvZmZzZXRzTWF0cml4LCBub3JtYWxzTWF0cml4LCBwb3NpdGlvbk1hdHJpeCwgcm90YXRpb25zTWF0cml4LCBwcm9qZWN0aW9uTWF0cml4KTtcblxuICAgIGNvbnN0IGNvdW50ID0gdGhpcy5nZXRDb3VudCgpLFxuICAgICAgICAgIHN0YXJ0ID0gMCxcbiAgICAgICAgICBmaW5pc2ggPSBjb3VudDsgLy8vXG5cbiAgICBjYW52YXMuZHJhd0VsZW1lbnRzKHN0YXJ0LCBmaW5pc2gpO1xuICB9XG5cbiAgc3RhdGljIGZyb21Ob3RoaW5nKGNhbnZhcykge1xuICAgIGNvbnN0IGZhY2V0cyA9IFtdLFxuICAgICAgICAgIHByb2dyYW0gPSBjcmVhdGVQcm9ncmFtKHZlcnRleFNoYWRlclNvdXJjZSwgZnJhZ21lbnRTaGFkZXJTb3VyY2UsIGNhbnZhcyksXG4gICAgICAgICAgY29sb3VyUmVuZGVyZXJEYXRhID0gQ29sb3VyUmVuZGVyZXJEYXRhLmZyb21Ob3RoaW5nKCksXG4gICAgICAgICAgY29sb3VyUmVuZGVyZXJCdWZmZXJzID0gQ29sb3VyUmVuZGVyZXJCdWZmZXJzLmZyb21Ob3RoaW5nKCksXG4gICAgICAgICAgY29sb3VyVW5pZm9ybUxvY2F0aW9ucyA9IENvbG91clVuaWZvcm1Mb2NhdGlvbnMuZnJvbVByb2dyYW0ocHJvZ3JhbSwgY2FudmFzKSxcbiAgICAgICAgICBjb2xvdXJBdHRyaWJ1dGVMb2NhdGlvbnMgPSBDb2xvdXJBdHRyaWJ1dGVMb2NhdGlvbnMuZnJvbVByb2dyYW0ocHJvZ3JhbSwgY2FudmFzKSxcbiAgICAgICAgICByZW5kZXJlckRhdGEgPSBjb2xvdXJSZW5kZXJlckRhdGEsICAvLy9cbiAgICAgICAgICByZW5kZXJlckJ1ZmZlcnMgPSBjb2xvdXJSZW5kZXJlckJ1ZmZlcnMsICAvLy9cbiAgICAgICAgICB1bmlmb3JtTG9jYXRpb25zID0gY29sb3VyVW5pZm9ybUxvY2F0aW9ucywgIC8vL1xuICAgICAgICAgIGF0dHJpYnV0ZUxvY2F0aW9ucyA9IGNvbG91ckF0dHJpYnV0ZUxvY2F0aW9ucywgIC8vL1xuICAgICAgICAgIGNvbG91clJlbmRlcmVyID0gbmV3IENvbG91clJlbmRlcmVyKGZhY2V0cywgcHJvZ3JhbSwgcmVuZGVyZXJEYXRhLCByZW5kZXJlckJ1ZmZlcnMsIHVuaWZvcm1Mb2NhdGlvbnMsIGF0dHJpYnV0ZUxvY2F0aW9ucyk7XG4gICAgXG4gICAgcmV0dXJuIGNvbG91clJlbmRlcmVyO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBsaWdodGluZ1NvdXJjZSBmcm9tIFwiLi4vLi4vc291cmNlL2xpZ2h0aW5nXCI7XG5pbXBvcnQgcG9zaXRpb25Tb3VyY2UgZnJvbSBcIi4uLy4uL3NvdXJjZS9wb3NpdGlvblwiO1xuXG5leHBvcnQgY29uc3QgdGV4dHVyZUNvb3JkaW5hdGVBdHRyaWJ1dGVOYW1lID0gXCJhVGV4dHVyZUNvb3JkaW5hdGVcIjtcblxuY29uc3QgdmVydGV4U2hhZGVyU291cmNlID0gbmV3IFN0cmluZyhgXG4gICAgICAgIFxuICAgICAgICBhdHRyaWJ1dGUgdmVjMiAke3RleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTmFtZX07XG4gICAgICAgIFxuICAgICAgICAke2xpZ2h0aW5nU291cmNlfVxuICAgICAgXG4gICAgICAgICR7cG9zaXRpb25Tb3VyY2V9XG5cbiAgICAgICAgdmFyeWluZyBoaWdocCB2ZWMzIHZMaWdodGluZztcbiAgICAgICAgXG4gICAgICAgIHZhcnlpbmcgaGlnaHAgdmVjMiB2VGV4dHVyZUNvb3JkaW5hdGU7XG4gICAgICAgIFxuICAgICAgICB2b2lkIG1haW4oKSB7XG4gICAgICAgICAgdkxpZ2h0aW5nID0gY2FsY3VsYXRlTGlnaHRpbmcoKTtcblxuICAgICAgICAgIGdsX1Bvc2l0aW9uID0gY2FsY3VsYXRlUG9zaXRpb24oKTtcbiAgICAgICAgICAgICAgICAgICAgXG4gICAgICAgICAgdlRleHR1cmVDb29yZGluYXRlID0gJHt0ZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZU5hbWV9O1xuICAgICAgICB9XG4gICAgICAgIFxuICAgICAgYCk7XG5cbmV4cG9ydCBkZWZhdWx0IHZlcnRleFNoYWRlclNvdXJjZTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFJlbmRlcmVyRGF0YSBmcm9tIFwiLi4vLi4vcmVuZGVyZXIvZGF0YVwiO1xuXG5pbXBvcnQgeyBhZGQsIGZsYXR0ZW4gfSBmcm9tIFwiLi4vLi4vdXRpbGl0aWVzL2FycmF5XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRleHR1cmVSZW5kZXJlckRhdGEgZXh0ZW5kcyBSZW5kZXJlckRhdGEge1xuICBjb25zdHJ1Y3Rvcih2ZXJ0ZXhQb3NpdGlvbnNEYXRhLCB2ZXJ0ZXhOb3JtYWxzRGF0YSwgdmVydGV4SW5kZXhlc0RhdGEsIHZlcnRleFRleHR1cmVDb29yZGluYXRlc0RhdGEpIHtcbiAgICBzdXBlcih2ZXJ0ZXhQb3NpdGlvbnNEYXRhLCB2ZXJ0ZXhOb3JtYWxzRGF0YSwgdmVydGV4SW5kZXhlc0RhdGEpO1xuXG4gICAgdGhpcy52ZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZXNEYXRhID0gdmVydGV4VGV4dHVyZUNvb3JkaW5hdGVzRGF0YTtcbiAgfVxuXG4gIGdldFZlcnRleFRleHR1cmVDb29yZGluYXRlc0RhdGEoKSB7XG4gICAgcmV0dXJuIHRoaXMudmVydGV4VGV4dHVyZUNvb3JkaW5hdGVzRGF0YTtcbiAgfVxuXG4gIGFkZFZlcnRleFRleHR1cmVDb29yZGluYXRlVHVwbGVzKHZlcnRleFRleHR1cmVDb29yZGluYXRlVHVwbGVzKSB7XG4gICAgY29uc3QgdmVydGV4VGV4dHVyZUNvb3JkaW5hdGVzRGF0YSA9IGZsYXR0ZW4odmVydGV4VGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMpO1xuXG4gICAgYWRkKHRoaXMudmVydGV4VGV4dHVyZUNvb3JkaW5hdGVzRGF0YSwgdmVydGV4VGV4dHVyZUNvb3JkaW5hdGVzRGF0YSk7XG4gIH1cblxuICBzdGF0aWMgZnJvbU5vdGhpbmcoKSB7IFxuICAgIGNvbnN0IHZlcnRleFRleHR1cmVDb29yZGluYXRlc0RhdGEgPSBbXSxcbiAgICAgICAgICB0ZXh0dXJlUmVuZGVyZXJEYXRhID0gUmVuZGVyZXJEYXRhLmZyb21Ob3RoaW5nKFRleHR1cmVSZW5kZXJlckRhdGEsIHZlcnRleFRleHR1cmVDb29yZGluYXRlc0RhdGEpO1xuICAgIFxuICAgIHJldHVybiB0ZXh0dXJlUmVuZGVyZXJEYXRhO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBzYW1wbGVyTmFtZSA9IFwidVNhbXBsZXJcIjtcblxuY29uc3QgZnJhZ21lbnRTaGFkZXJTb3VyY2UgPSBuZXcgU3RyaW5nKGBcbiAgICAgICAgXG4gICAgICAgIHVuaWZvcm0gc2FtcGxlcjJEICR7c2FtcGxlck5hbWV9O1xuXG4gICAgICAgIHZhcnlpbmcgaGlnaHAgdmVjMyB2TGlnaHRpbmc7XG4gICAgICAgICAgICAgICAgICAgXG4gICAgICAgIHZhcnlpbmcgaGlnaHAgdmVjMiB2VGV4dHVyZUNvb3JkaW5hdGU7XG4gICAgICAgIFxuICAgICAgICB2b2lkIG1haW4oKSB7XG4gICAgICAgICAgaGlnaHAgdmVjNCB0ZXhlbENvbG91ciA9IHRleHR1cmUyRCgke3NhbXBsZXJOYW1lfSwgdlRleHR1cmVDb29yZGluYXRlKTtcbiAgICAgICAgICBcbiAgICAgICAgICBnbF9GcmFnQ29sb3IgPSB2ZWM0KHRleGVsQ29sb3VyLnJnYiAqIHZMaWdodGluZywgdGV4ZWxDb2xvdXIuYSk7ICBcbiAgICAgICAgfVxuICAgICAgICBcbiAgICAgIGApO1xuXG5leHBvcnQgZGVmYXVsdCBmcmFnbWVudFNoYWRlclNvdXJjZTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFJlbmRlcmVyQnVmZmVycyBmcm9tIFwiLi4vLi4vcmVuZGVyZXIvYnVmZmVyc1wiO1xuXG5jb25zdCB0ZXh0dXJlQ29vcmRpbmF0ZUNvbXBvbmVudHMgPSAyO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBUZXh0dXJlUmVuZGVyZXJCdWZmZXJzIGV4dGVuZHMgUmVuZGVyZXJCdWZmZXJzIHtcbiAgY29uc3RydWN0b3IodmVydGV4UG9zaXRpb25zQnVmZmVyLCB2ZXJ0ZXhOb3JtYWxzQnVmZmVyLCB2ZXJ0ZXhJbmRleGVzRWxlbWVudEJ1ZmZlciwgdGV4dHVyZUNvb3JkaW5hdGVzQnVmZmVyKSB7XG4gICAgc3VwZXIodmVydGV4UG9zaXRpb25zQnVmZmVyLCB2ZXJ0ZXhOb3JtYWxzQnVmZmVyLCB2ZXJ0ZXhJbmRleGVzRWxlbWVudEJ1ZmZlcik7XG5cbiAgICB0aGlzLnRleHR1cmVDb29yZGluYXRlc0J1ZmZlciA9IHRleHR1cmVDb29yZGluYXRlc0J1ZmZlcjtcbiAgfVxuXG4gIGNyZWF0ZVRleHR1cmVDb29yZGluYXRlc0J1ZmZlcih0ZXh0dXJlQ29vcmRpbmF0ZXNEYXRhLCBjYW52YXMpIHtcbiAgICB0aGlzLnRleHR1cmVDb29yZGluYXRlc0J1ZmZlciA9IGNhbnZhcy5jcmVhdGVCdWZmZXIodGV4dHVyZUNvb3JkaW5hdGVzRGF0YSk7XG4gIH1cblxuICBiaW5kVGV4dHVyZUNvb3JkaW5hdGVzQnVmZmVyKHRleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTG9jYXRpb24sIGNhbnZhcykge1xuICAgIGNhbnZhcy5iaW5kQnVmZmVyKHRoaXMudGV4dHVyZUNvb3JkaW5hdGVzQnVmZmVyLCB0ZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZUxvY2F0aW9uLCB0ZXh0dXJlQ29vcmRpbmF0ZUNvbXBvbmVudHMpO1xuICB9XG5cbiAgY3JlYXRlQnVmZmVycyh2ZXJ0ZXhQb3NpdGlvbnNEYXRhLCB2ZXJ0ZXhOb3JtYWxzRGF0YSwgdmVydGV4SW5kZXhlc0RhdGEsIHRleHR1cmVDb29yZGluYXRlc0RhdGEsIGNhbnZhcykge1xuICAgIHN1cGVyLmNyZWF0ZUJ1ZmZlcnModmVydGV4UG9zaXRpb25zRGF0YSwgdmVydGV4Tm9ybWFsc0RhdGEsIHZlcnRleEluZGV4ZXNEYXRhLCBjYW52YXMpO1xuXG4gICAgdGhpcy5jcmVhdGVUZXh0dXJlQ29vcmRpbmF0ZXNCdWZmZXIodGV4dHVyZUNvb3JkaW5hdGVzRGF0YSwgY2FudmFzKTtcbiAgfVxuXG4gIGJpbmRCdWZmZXJzKHZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uLCB2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uLCB0ZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZUxvY2F0aW9uLCBjYW52YXMpIHtcbiAgICBzdXBlci5iaW5kQnVmZmVycyh2ZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVMb2NhdGlvbiwgdmVydGV4UG9zaXRpb25BdHRyaWJ1dGVMb2NhdGlvbiwgY2FudmFzKTtcblxuICAgIHRoaXMuYmluZFRleHR1cmVDb29yZGluYXRlc0J1ZmZlcih0ZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZUxvY2F0aW9uLCBjYW52YXMpO1xuICB9XG5cbiAgc3RhdGljIGZyb21Ob3RoaW5nKCkge1xuICAgIGNvbnN0IHRleHR1cmVDb29yZGluYXRlc0J1ZmZlciA9IG51bGwsICAvLy9cbiAgICAgICAgICB0ZXh0dXJlUmVuZGVyZXJCdWZmZXJzID0gUmVuZGVyZXJCdWZmZXJzLmZyb21Ob3RoaW5nKFRleHR1cmVSZW5kZXJlckJ1ZmZlcnMsIHRleHR1cmVDb29yZGluYXRlc0J1ZmZlcik7XG4gICAgXG4gICAgcmV0dXJuIHRleHR1cmVSZW5kZXJlckJ1ZmZlcnM7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFVuaWZvcm1Mb2NhdGlvbnMgZnJvbSBcIi4uLy4uL2xvY2F0aW9ucy91bmlmb3JtXCI7XG5cbmltcG9ydCB7IHNhbXBsZXJOYW1lIH0gZnJvbSBcIi4uLy4uL3NvdXJjZS90ZXh0dXJlL2ZyYWdtZW50U2hhZGVyXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRleHR1cmVVbmlmb3JtTG9jYXRpb25zIGV4dGVuZHMgVW5pZm9ybUxvY2F0aW9ucyB7XG4gIGNvbnN0cnVjdG9yKG9mZnNldHNNYXRyaXhVbmlmb3JtTG9jYXRpb24sIG5vcm1hbHNNYXRyaXhVbmlmb3JtTG9jYXRpb24sIHBvc2l0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uLCByb3RhdGlvbnNNYXRyaXhVbmlmb3JtTG9jYXRpb24sIHByb2plY3Rpb25NYXRyaXhVbmlmb3JtTG9jYXRpb24sIHNhbXBsZXJVbmlmb3JtTG9jYXRpb24pIHtcbiAgICBzdXBlcihvZmZzZXRzTWF0cml4VW5pZm9ybUxvY2F0aW9uLCBub3JtYWxzTWF0cml4VW5pZm9ybUxvY2F0aW9uLCBwb3NpdGlvbk1hdHJpeFVuaWZvcm1Mb2NhdGlvbiwgcm90YXRpb25zTWF0cml4VW5pZm9ybUxvY2F0aW9uLCBwcm9qZWN0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uKTtcbiAgICBcbiAgICB0aGlzLnNhbXBsZXJVbmlmb3JtTG9jYXRpb24gPSBzYW1wbGVyVW5pZm9ybUxvY2F0aW9uO1xuICB9XG4gIFxuICBnZXRTYW1wbGVyVW5pZm9ybUxvY2F0aW9uKCkge1xuICAgIHJldHVybiB0aGlzLnNhbXBsZXJVbmlmb3JtTG9jYXRpb247XG4gIH1cblxuICBzdGF0aWMgZnJvbVByb2dyYW0ocHJvZ3JhbSwgY2FudmFzKSB7XG4gICAgY29uc3Qgc2FtcGxlclVuaWZvcm1Mb2NhdGlvbiA9IGNhbnZhcy5nZXRVbmlmb3JtTG9jYXRpb24ocHJvZ3JhbSwgc2FtcGxlck5hbWUpLFxuICAgICAgICAgIHRleHR1cmVVbmlmb3JtTG9jYXRpb25zID0gVW5pZm9ybUxvY2F0aW9ucy5mcm9tUHJvZ3JhbShUZXh0dXJlVW5pZm9ybUxvY2F0aW9ucywgcHJvZ3JhbSwgY2FudmFzLCBzYW1wbGVyVW5pZm9ybUxvY2F0aW9uKTtcbiAgICBcbiAgICByZXR1cm4gdGV4dHVyZVVuaWZvcm1Mb2NhdGlvbnM7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IEF0dHJpYnV0ZUxvY2F0aW9ucyBmcm9tIFwiLi4vLi4vbG9jYXRpb25zL2F0dHJpYnV0ZVwiO1xuXG5pbXBvcnQgeyB0ZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZU5hbWUgfSBmcm9tIFwiLi4vLi4vc291cmNlL3RleHR1cmUvdmVydGV4U2hhZGVyXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRleHR1cmVBdHRyaWJ1dGVMb2NhdGlvbnMgZXh0ZW5kcyBBdHRyaWJ1dGVMb2NhdGlvbnMge1xuICBjb25zdHJ1Y3Rvcih2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uLCB2ZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVMb2NhdGlvbiwgdGV4dHVyZUNvb3JkaW5hdGVBdHRyaWJ1dGVMb2NhdGlvbikge1xuICAgIHN1cGVyKHZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24sIHZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uKTtcbiAgICBcbiAgICB0aGlzLnRleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTG9jYXRpb24gPSB0ZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZUxvY2F0aW9uO1xuICB9XG4gIFxuICBnZXRUZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZUxvY2F0aW9uKCkge1xuICAgIHJldHVybiB0aGlzLnRleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTG9jYXRpb247XG4gIH1cbiAgXG4gIHN0YXRpYyBmcm9tUHJvZ3JhbShwcm9ncmFtLCBjYW52YXMpIHtcbiAgICBjb25zdCB0ZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZUxvY2F0aW9uID0gY2FudmFzLmdldEF0dHJpYnV0ZUxvY2F0aW9uKHByb2dyYW0sIHRleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTmFtZSksXG4gICAgICAgICAgdGV4dHVyZUF0dHJpYnV0ZUxvY2F0aW9ucyA9IEF0dHJpYnV0ZUxvY2F0aW9ucy5mcm9tUHJvZ3JhbShUZXh0dXJlQXR0cmlidXRlTG9jYXRpb25zLCBwcm9ncmFtLCBjYW52YXMsIHRleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTG9jYXRpb24pO1xuICAgIFxuICAgIHJldHVybiB0ZXh0dXJlQXR0cmlidXRlTG9jYXRpb25zO1xuICB9ICBcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFJlbmRlcmVyIGZyb20gXCIuLi9yZW5kZXJlclwiO1xuaW1wb3J0IHZlcnRleFNoYWRlclNvdXJjZSBmcm9tIFwiLi9zb3VyY2UvdGV4dHVyZS92ZXJ0ZXhTaGFkZXJcIjtcbmltcG9ydCBUZXh0dXJlUmVuZGVyZXJEYXRhIGZyb20gXCIuLi9yZW5kZXJlci9kYXRhL3RleHR1cmVcIjtcbmltcG9ydCBmcmFnbWVudFNoYWRlclNvdXJjZSBmcm9tIFwiLi9zb3VyY2UvdGV4dHVyZS9mcmFnbWVudFNoYWRlclwiO1xuaW1wb3J0IFRleHR1cmVSZW5kZXJlckJ1ZmZlcnMgZnJvbSBcIi4uL3JlbmRlcmVyL2J1ZmZlcnMvdGV4dHVyZVwiO1xuaW1wb3J0IFRleHR1cmVVbmlmb3JtTG9jYXRpb25zIGZyb20gXCIuL2xvY2F0aW9ucy90ZXh0dXJlL3VuaWZvcm1cIjtcbmltcG9ydCBUZXh0dXJlQXR0cmlidXRlTG9jYXRpb25zIGZyb20gXCIuL2xvY2F0aW9ucy90ZXh0dXJlL2F0dHJpYnV0ZVwiO1xuXG5pbXBvcnQgeyBjcmVhdGVQcm9ncmFtIH0gZnJvbSBcIi4uL3JlbmRlcmVyXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRleHR1cmVSZW5kZXJlciBleHRlbmRzIFJlbmRlcmVyIHtcbiAgZ2V0VGV4dHVyZUNvb3JkaW5hdGVBdHRyaWJ1dGVMb2NhdGlvbigpIHtcbiAgICBjb25zdCBhdHRyaWJ1dGVMb2NhdGlvbnMgPSB0aGlzLmdldEF0dHJpYnV0ZUxvY2F0aW9ucygpLFxuICAgICAgICAgIHRleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTG9jYXRpb24gPSBhdHRyaWJ1dGVMb2NhdGlvbnMuZ2V0VGV4dHVyZUNvb3JkaW5hdGVBdHRyaWJ1dGVMb2NhdGlvbigpO1xuXG4gICAgcmV0dXJuIHRleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTG9jYXRpb247XG4gIH1cblxuICBjcmVhdGVCdWZmZXJzKGNhbnZhcykge1xuICAgIGNvbnN0IHJlbmRlcmVyRGF0YSA9IHRoaXMuZ2V0UmVuZGVyZXJEYXRhKCksXG4gICAgICAgICAgcmVuZGVyZXJCdWZmZXJzID0gdGhpcy5nZXRSZW5kZXJlckJ1ZmZlcnMoKSxcbiAgICAgICAgICB2ZXJ0ZXhQb3NpdGlvbnNEYXRhID0gcmVuZGVyZXJEYXRhLmdldFZlcnRleFBvc2l0aW9uc0RhdGEoKSxcbiAgICAgICAgICB2ZXJ0ZXhOb3JtYWxzRGF0YSA9IHJlbmRlcmVyRGF0YS5nZXRWZXJ0ZXhOb3JtYWxzRGF0YSgpLFxuICAgICAgICAgIHZlcnRleEluZGV4ZXNEYXRhID0gcmVuZGVyZXJEYXRhLmdldFZlcnRleEluZGV4ZXNEYXRhKCksXG4gICAgICAgICAgdmVydGV4VGV4dHVyZUNvb3JkaW5hdGVzRGF0YSA9IHJlbmRlcmVyRGF0YS5nZXRWZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZXNEYXRhKCk7XG5cbiAgICByZW5kZXJlckJ1ZmZlcnMuY3JlYXRlQnVmZmVycyh2ZXJ0ZXhQb3NpdGlvbnNEYXRhLCB2ZXJ0ZXhOb3JtYWxzRGF0YSwgdmVydGV4SW5kZXhlc0RhdGEsIHZlcnRleFRleHR1cmVDb29yZGluYXRlc0RhdGEsIGNhbnZhcyk7XG4gIH1cblxuICBiaW5kQnVmZmVycyhjYW52YXMpIHtcbiAgICBjb25zdCByZW5kZXJlckJ1ZmZlcnMgPSB0aGlzLmdldFJlbmRlcmVyQnVmZmVycygpLFxuICAgICAgICAgIHZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uID0gdGhpcy5nZXRWZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVMb2NhdGlvbigpLFxuICAgICAgICAgIHZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24gPSB0aGlzLmdldFZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24oKSxcbiAgICAgICAgICB0ZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZUxvY2F0aW9uID0gdGhpcy5nZXRUZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZUxvY2F0aW9uKCk7XG5cbiAgICByZW5kZXJlckJ1ZmZlcnMuYmluZEJ1ZmZlcnModmVydGV4Tm9ybWFsQXR0cmlidXRlTG9jYXRpb24sIHZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24sIHRleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTG9jYXRpb24sIGNhbnZhcyk7XG4gIH1cblxuICB1c2VUZXh0dXJlKGluZGV4LCBjYW52YXMpIHtcbiAgICBjb25zdCB1bmlmb3JtTG9jYXRpb25zID0gdGhpcy5nZXRVbmlmb3JtTG9jYXRpb25zKCksXG4gICAgICAgICAgc2FtcGxlclVuaWZvcm1Mb2NhdGlvbiA9IHVuaWZvcm1Mb2NhdGlvbnMuZ2V0U2FtcGxlclVuaWZvcm1Mb2NhdGlvbigpLFxuICAgICAgICAgIHNhbXBsZXJVbmlmb3JtTG9jYXRpb25JbnRlZ2VyVmFsdWUgPSBpbmRleDsgLy8vXG5cbiAgICBjYW52YXMuc2V0VW5pZm9ybUxvY2F0aW9uSW50ZWdlclZhbHVlKHNhbXBsZXJVbmlmb3JtTG9jYXRpb24sIHNhbXBsZXJVbmlmb3JtTG9jYXRpb25JbnRlZ2VyVmFsdWUpO1xuICB9XG5cbiAgc3RhdGljIGZyb21Ob3RoaW5nKENsYXNzLCBjYW52YXMsIC4uLnJlbWFpbmluZ0FyZ3VtZW50cykge1xuICAgIGNvbnN0IGZhY2V0cyA9IFtdLFxuICAgICAgICAgIHByb2dyYW0gPSBjcmVhdGVQcm9ncmFtKHZlcnRleFNoYWRlclNvdXJjZSwgZnJhZ21lbnRTaGFkZXJTb3VyY2UsIGNhbnZhcyksXG4gICAgICAgICAgdGV4dHVyZVJlbmRlcmVyRGF0YSA9IFRleHR1cmVSZW5kZXJlckRhdGEuZnJvbU5vdGhpbmcoKSxcbiAgICAgICAgICB0ZXh0dXJlUmVuZGVyZXJCdWZmZXJzID0gVGV4dHVyZVJlbmRlcmVyQnVmZmVycy5mcm9tTm90aGluZygpLFxuICAgICAgICAgIHRleHR1cmVVbmlmb3JtTG9jYXRpb25zID0gVGV4dHVyZVVuaWZvcm1Mb2NhdGlvbnMuZnJvbVByb2dyYW0ocHJvZ3JhbSwgY2FudmFzKSxcbiAgICAgICAgICB0ZXh0dXJlQXR0cmlidXRlTG9jYXRpb25zID0gVGV4dHVyZUF0dHJpYnV0ZUxvY2F0aW9ucy5mcm9tUHJvZ3JhbShwcm9ncmFtLCBjYW52YXMpLFxuICAgICAgICAgIHJlbmRlcmVyRGF0YSA9IHRleHR1cmVSZW5kZXJlckRhdGEsICAvLy9cbiAgICAgICAgICByZW5kZXJlckJ1ZmZlcnMgPSB0ZXh0dXJlUmVuZGVyZXJCdWZmZXJzLCAvLy9cbiAgICAgICAgICB1bmlmb3JtTG9jYXRpb25zID0gdGV4dHVyZVVuaWZvcm1Mb2NhdGlvbnMsIC8vL1xuICAgICAgICAgIGF0dHJpYnV0ZUxvY2F0aW9ucyA9IHRleHR1cmVBdHRyaWJ1dGVMb2NhdGlvbnMsIC8vL1xuICAgICAgICAgIHRleHR1cmVSZW5kZXJlciA9IG5ldyBDbGFzcyhmYWNldHMsIHByb2dyYW0sIHJlbmRlcmVyRGF0YSwgcmVuZGVyZXJCdWZmZXJzLCB1bmlmb3JtTG9jYXRpb25zLCBhdHRyaWJ1dGVMb2NhdGlvbnMsIC4uLnJlbWFpbmluZ0FyZ3VtZW50cyk7XG5cbiAgICBjYW52YXMuZW5hYmxlQW5pc290cm9waWNGaWx0ZXJpbmcoKTsgIC8vL1xuXG4gICAgcmV0dXJuIHRleHR1cmVSZW5kZXJlcjtcbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgVGV4dHVyZVJlbmRlcmVyIGZyb20gXCIuLi8uLi9yZW5kZXJlci90ZXh0dXJlXCI7XG5cbmltcG9ydCB7IGFkZCwgZmlyc3QgfSBmcm9tIFwiLi4vLi4vdXRpbGl0aWVzL2FycmF5XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEltYWdlc1RleHR1cmVSZW5kZXJlciBleHRlbmRzIFRleHR1cmVSZW5kZXJlciB7XG5cdGNvbnN0cnVjdG9yKGZhY2V0cywgcHJvZ3JhbSwgcmVuZGVyZXJEYXRhLCByZW5kZXJlckJ1ZmZlcnMsIHVuaWZvcm1Mb2NhdGlvbnMsIGF0dHJpYnV0ZUxvY2F0aW9ucywgaW1hZ2VOYW1lcywgZmFjZXRzTWFwLCBvZmZzZXRzKSB7XG5cdFx0c3VwZXIoZmFjZXRzLCBwcm9ncmFtLCByZW5kZXJlckRhdGEsIHJlbmRlcmVyQnVmZmVycywgdW5pZm9ybUxvY2F0aW9ucywgYXR0cmlidXRlTG9jYXRpb25zKTtcblxuXHRcdHRoaXMuaW1hZ2VOYW1lcyA9IGltYWdlTmFtZXM7XG5cdFx0dGhpcy5mYWNldHNNYXAgPSBmYWNldHNNYXA7XG5cdFx0dGhpcy5vZmZzZXRzID0gb2Zmc2V0cztcblx0fVxuXG5cdGFkZEZhY2V0cyhmYWNldHMpIHtcblx0ICBjb25zdCB0ZXh0dXJlZEZhY2V0cyA9IGZhY2V0cywgIC8vL1xuICAgICAgICAgIHRleHR1cmVkRmFjZXRzTGVuZ3RoID0gdGV4dHVyZWRGYWNldHMubGVuZ3RoO1xuXG5cdCAgaWYgKHRleHR1cmVkRmFjZXRzTGVuZ3RoID4gMCkge1xuXHQgICAgY29uc3QgZmlyc3RUZXh0dXJlZEZhY2V0ID0gZmlyc3QodGV4dHVyZWRGYWNldHMpLFxuICAgICAgICAgICAgdGV4dHVyZWRGYWNldCA9IGZpcnN0VGV4dHVyZWRGYWNldCwgLy8vXG4gICAgICAgICAgICBpbWFnZU5hbWUgPSB0ZXh0dXJlZEZhY2V0LmdldEltYWdlTmFtZSgpLFxuICAgICAgICAgICAgZmFjZXRzID0gdGhpcy5mYWNldHNNYXBbaW1hZ2VOYW1lXTtcblxuXHQgICAgYWRkKGZhY2V0cywgdGV4dHVyZWRGYWNldHMpXG4gICAgfVxuICB9XG5cbiAgY3JlYXRlQnVmZmVycyhjYW52YXMpIHtcbiAgICBjb25zdCB2ZXJ0ZXhJbmRleGVzID0gW10sXG4gICAgICAgICAgdmVydGV4Tm9ybWFscyA9IFtdLFxuICAgICAgICAgIHZlcnRleFBvc2l0aW9ucyA9IFtdLFxuICAgICAgICAgIHZlcnRleFRleHR1cmVDb29yZGluYXRlVHVwbGVzID0gW107XG5cbiAgICBsZXQgaW5kZXggPSAwO1xuXG4gICAgdGhpcy5pbWFnZU5hbWVzLmZvckVhY2goKGltYWdlTmFtZSkgPT4ge1xuICAgICAgY29uc3QgZmFjZXRzID0gdGhpcy5mYWNldHNNYXBbaW1hZ2VOYW1lXTtcblxuICAgICAgZmFjZXRzLmZvckVhY2goKGZhY2V0KSA9PiB7XG4gICAgICAgIGNvbnN0IHRleHR1cmVkRmFjZXQgPSBmYWNldCwgIC8vL1xuICAgICAgICAgICAgICBmYWNldFZlcnRleEluZGV4ZXMgPSBmYWNldC5nZXRWZXJ0ZXhJbmRleGVzKGluZGV4KSxcbiAgICAgICAgICAgICAgZmFjZXRWZXJ0ZXhOb3JtYWxzID0gZmFjZXQuZ2V0VmVydGV4Tm9ybWFscygpLFxuICAgICAgICAgICAgICBmYWNldFZlcnRleFBvc2l0aW9ucyA9IGZhY2V0LmdldFZlcnRleFBvc2l0aW9ucygpLFxuICAgICAgICAgICAgICB0ZXh0dXJlZEZhY2V0VGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMgPSB0ZXh0dXJlZEZhY2V0LmdldFRleHR1cmVDb29yZGluYXRlVHVwbGVzKCksXG4gICAgICAgICAgICAgIHRleHR1cmVkRmFjZXRWZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyA9IHRleHR1cmVkRmFjZXRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlczsgIC8vL1xuXG4gICAgICAgIGFkZCh2ZXJ0ZXhJbmRleGVzLCBmYWNldFZlcnRleEluZGV4ZXMpO1xuICAgICAgICBhZGQodmVydGV4Tm9ybWFscywgZmFjZXRWZXJ0ZXhOb3JtYWxzKTtcbiAgICAgICAgYWRkKHZlcnRleFBvc2l0aW9ucywgZmFjZXRWZXJ0ZXhQb3NpdGlvbnMpO1xuICAgICAgICBhZGQodmVydGV4VGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMsIHRleHR1cmVkRmFjZXRWZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyk7XG5cbiAgICAgICAgaW5kZXgrKztcbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBvZmZzZXQgPSBpbmRleCAqIDM7ICAvLy9cblxuICAgICAgdGhpcy5vZmZzZXRzLnB1c2gob2Zmc2V0KTtcbiAgICB9KTtcblxuICAgIGNvbnN0IHJlbmRlcmVyRGF0YSA9IHRoaXMuZ2V0UmVuZGVyZXJEYXRhKCk7XG5cbiAgICByZW5kZXJlckRhdGEuYWRkVmVydGV4SW5kZXhlcyh2ZXJ0ZXhJbmRleGVzKTtcbiAgICByZW5kZXJlckRhdGEuYWRkVmVydGV4Tm9ybWFscyh2ZXJ0ZXhOb3JtYWxzKTtcbiAgICByZW5kZXJlckRhdGEuYWRkVmVydGV4UG9zaXRpb25zKHZlcnRleFBvc2l0aW9ucyk7XG4gICAgcmVuZGVyZXJEYXRhLmFkZFZlcnRleFRleHR1cmVDb29yZGluYXRlVHVwbGVzKHZlcnRleFRleHR1cmVDb29yZGluYXRlVHVwbGVzKTtcblxuICAgIHN1cGVyLmNyZWF0ZUJ1ZmZlcnMoY2FudmFzKTtcbiAgfVxuXG4gIHJlbmRlcihvZmZzZXRzTWF0cml4LCBub3JtYWxzTWF0cml4LCBwb3NpdGlvbk1hdHJpeCwgcm90YXRpb25zTWF0cml4LCBwcm9qZWN0aW9uTWF0cml4LCBjYW52YXMpIHtcbiAgICBjb25zdCBwcm9ncmFtID0gdGhpcy5nZXRQcm9ncmFtKCk7XG5cbiAgICBjYW52YXMudXNlUHJvZ3JhbShwcm9ncmFtKTtcblxuICAgIHRoaXMuYmluZEJ1ZmZlcnMoY2FudmFzKTtcblxuICAgIGNvbnN0IHJlbmRlcmVyID0gdGhpczsgIC8vL1xuXG4gICAgY2FudmFzLnJlbmRlcihyZW5kZXJlciwgb2Zmc2V0c01hdHJpeCwgbm9ybWFsc01hdHJpeCwgcG9zaXRpb25NYXRyaXgsIHJvdGF0aW9uc01hdHJpeCwgcHJvamVjdGlvbk1hdHJpeCk7XG5cbiAgICBsZXQgc3RhcnQsXG4gICAgICAgIGZpbmlzaCA9IDA7ICAvLy9cblxuICAgIHRoaXMub2Zmc2V0cy5mb3JFYWNoKChvZmZzZXQsIGluZGV4KSA9PiB7XG4gICAgICBzdGFydCA9IGZpbmlzaDsgLy8vXG5cbiAgICAgIGZpbmlzaCA9IG9mZnNldDsgIC8vL1xuXG4gICAgICB0aGlzLnVzZVRleHR1cmUoaW5kZXgsIGNhbnZhcyk7XG5cbiAgICAgIGNhbnZhcy5kcmF3RWxlbWVudHMoc3RhcnQsIGZpbmlzaCk7XG4gICAgfSk7XG4gIH1cblxuICBzdGF0aWMgZnJvbUltYWdlc0ltYWdlTmFtZXNBbmRJbWFnZVRpbGluZyhpbWFnZXMsIGltYWdlTmFtZXMsIGltYWdlVGlsaW5nLCBjYW52YXMpIHtcbiAgICBjb25zdCBvZmZzZXRzID0gW10sXG4gICAgICAgICAgZmFjZXRzTWFwID0ge307XG5cbiAgICBpbWFnZXMuZm9yRWFjaCgoaW1hZ2UsIGluZGV4KSA9PiB7XG4gICAgICBjb25zdCBmYWNldHMgPSBbXSxcbiAgICAgICAgICAgIHJlcGVhdCA9IGltYWdlVGlsaW5nLCAvLy9cbiAgICAgICAgICAgIGltYWdlTmFtZSA9IGltYWdlTmFtZXNbaW5kZXhdO1xuXG4gICAgICBmYWNldHNNYXBbaW1hZ2VOYW1lXSA9IGZhY2V0cztcblxuICAgICAgY2FudmFzLmNyZWF0ZVRleHR1cmUoaW1hZ2UsIGluZGV4LCByZXBlYXQpO1xuICAgIH0pO1xuXG4gICAgY29uc3QgaW1hZ2VzVGV4dHVyZVJlbmRlcmVyID0gVGV4dHVyZVJlbmRlcmVyLmZyb21Ob3RoaW5nKEltYWdlc1RleHR1cmVSZW5kZXJlciwgY2FudmFzLCBpbWFnZU5hbWVzLCBmYWNldHNNYXAsIG9mZnNldHMpO1xuXG4gICAgcmV0dXJuIGltYWdlc1RleHR1cmVSZW5kZXJlcjtcbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgVGV4dHVyZVJlbmRlcmVyIGZyb20gXCIuLi8uLi9yZW5kZXJlci90ZXh0dXJlXCI7XG5cbmltcG9ydCB7IGFkZCB9IGZyb20gXCIuLi8uLi91dGlsaXRpZXMvYXJyYXlcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgSW1hZ2VNYXBUZXh0dXJlUmVuZGVyZXIgZXh0ZW5kcyBUZXh0dXJlUmVuZGVyZXIge1xuXHRjb25zdHJ1Y3RvcihmYWNldHMsIHByb2dyYW0sIHJlbmRlcmVyRGF0YSwgcmVuZGVyZXJCdWZmZXJzLCB1bmlmb3JtTG9jYXRpb25zLCBhdHRyaWJ1dGVMb2NhdGlvbnMsIGltYWdlTWFwSlNPTikge1xuXHRcdHN1cGVyKGZhY2V0cywgcHJvZ3JhbSwgcmVuZGVyZXJEYXRhLCByZW5kZXJlckJ1ZmZlcnMsIHVuaWZvcm1Mb2NhdGlvbnMsIGF0dHJpYnV0ZUxvY2F0aW9ucyk7XG5cblx0XHR0aGlzLmltYWdlTWFwSlNPTiA9IGltYWdlTWFwSlNPTjtcblx0fVxuXG4gIGNyZWF0ZUJ1ZmZlcnMoY2FudmFzKSB7XG4gICAgY29uc3QgZmFjZXRzID0gdGhpcy5nZXRGYWNldHMoKSxcbiAgICAgICAgICB2ZXJ0ZXhJbmRleGVzID0gW10sXG4gICAgICAgICAgdmVydGV4Tm9ybWFscyA9IFtdLFxuICAgICAgICAgIHZlcnRleFBvc2l0aW9ucyA9IFtdLFxuICAgICAgICAgIHZlcnRleFRleHR1cmVDb29yZGluYXRlVHVwbGVzID0gW107XG5cbiAgICBmYWNldHMuZm9yRWFjaCgoZmFjZXQsIGluZGV4KSA9PiB7XG4gICAgICBjb25zdCB0ZXh0dXJlZEZhY2V0ID0gZmFjZXQsICAvLy9cbiAgICAgICAgICAgIGZhY2V0VmVydGV4SW5kZXhlcyA9IGZhY2V0LmdldFZlcnRleEluZGV4ZXMoaW5kZXgpLFxuICAgICAgICAgICAgZmFjZXRWZXJ0ZXhOb3JtYWxzID0gZmFjZXQuZ2V0VmVydGV4Tm9ybWFscygpLFxuICAgICAgICAgICAgZmFjZXRWZXJ0ZXhQb3NpdGlvbnMgPSBmYWNldC5nZXRWZXJ0ZXhQb3NpdGlvbnMoKSxcbiAgICAgICAgICAgIG1hcHBlZFRleHR1cmVDb29yZGluYXRlVHVwbGVzID0gdGV4dHVyZWRGYWNldC5nZXRNYXBwZWRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyh0aGlzLmltYWdlTWFwSlNPTiksXG4gICAgICAgICAgICB0ZXh0dXJlZEZhY2V0VmVydGV4VGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMgPSBtYXBwZWRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlczsgLy8vXG5cbiAgICAgIGFkZCh2ZXJ0ZXhJbmRleGVzLCBmYWNldFZlcnRleEluZGV4ZXMpO1xuICAgICAgYWRkKHZlcnRleE5vcm1hbHMsIGZhY2V0VmVydGV4Tm9ybWFscyk7XG4gICAgICBhZGQodmVydGV4UG9zaXRpb25zLCBmYWNldFZlcnRleFBvc2l0aW9ucyk7XG4gICAgICBhZGQodmVydGV4VGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMsIHRleHR1cmVkRmFjZXRWZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyk7XG4gICAgfSk7XG5cbiAgICBjb25zdCByZW5kZXJlckRhdGEgPSB0aGlzLmdldFJlbmRlcmVyRGF0YSgpO1xuXG4gICAgcmVuZGVyZXJEYXRhLmFkZFZlcnRleEluZGV4ZXModmVydGV4SW5kZXhlcyk7XG4gICAgcmVuZGVyZXJEYXRhLmFkZFZlcnRleE5vcm1hbHModmVydGV4Tm9ybWFscyk7XG4gICAgcmVuZGVyZXJEYXRhLmFkZFZlcnRleFBvc2l0aW9ucyh2ZXJ0ZXhQb3NpdGlvbnMpO1xuICAgIHJlbmRlcmVyRGF0YS5hZGRWZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyh2ZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyk7XG5cbiAgICBzdXBlci5jcmVhdGVCdWZmZXJzKGNhbnZhcyk7XG4gIH1cblxuICBiaW5kQnVmZmVycyhjYW52YXMpIHtcbiAgICBjb25zdCByZW5kZXJlckJ1ZmZlcnMgPSB0aGlzLmdldFJlbmRlcmVyQnVmZmVycygpLFxuICAgICAgICAgIHZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uID0gdGhpcy5nZXRWZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVMb2NhdGlvbigpLFxuICAgICAgICAgIHZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24gPSB0aGlzLmdldFZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24oKSxcbiAgICAgICAgICB0ZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZUxvY2F0aW9uID0gdGhpcy5nZXRUZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZUxvY2F0aW9uKCk7XG5cbiAgICByZW5kZXJlckJ1ZmZlcnMuYmluZEJ1ZmZlcnModmVydGV4Tm9ybWFsQXR0cmlidXRlTG9jYXRpb24sIHZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24sIHRleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTG9jYXRpb24sIGNhbnZhcyk7XG4gIH1cblxuICB1c2VUZXh0dXJlKGluZGV4LCBjYW52YXMpIHtcbiAgICBjb25zdCB1bmlmb3JtTG9jYXRpb25zID0gdGhpcy5nZXRVbmlmb3JtTG9jYXRpb25zKCksXG4gICAgICAgICAgc2FtcGxlclVuaWZvcm1Mb2NhdGlvbiA9IHVuaWZvcm1Mb2NhdGlvbnMuZ2V0U2FtcGxlclVuaWZvcm1Mb2NhdGlvbigpLFxuICAgICAgICAgIHNhbXBsZXJVbmlmb3JtTG9jYXRpb25JbnRlZ2VyVmFsdWUgPSBpbmRleDsgLy8vXG5cbiAgICBjYW52YXMuc2V0VW5pZm9ybUxvY2F0aW9uSW50ZWdlclZhbHVlKHNhbXBsZXJVbmlmb3JtTG9jYXRpb24sIHNhbXBsZXJVbmlmb3JtTG9jYXRpb25JbnRlZ2VyVmFsdWUpO1xuICB9XG5cbiAgcmVuZGVyKG9mZnNldHNNYXRyaXgsIG5vcm1hbHNNYXRyaXgsIHBvc2l0aW9uTWF0cml4LCByb3RhdGlvbnNNYXRyaXgsIHByb2plY3Rpb25NYXRyaXgsIGNhbnZhcykge1xuICAgIGNvbnN0IHByb2dyYW0gPSB0aGlzLmdldFByb2dyYW0oKTtcblxuICAgIGNhbnZhcy51c2VQcm9ncmFtKHByb2dyYW0pO1xuXG4gICAgdGhpcy5iaW5kQnVmZmVycyhjYW52YXMpO1xuXG4gICAgY29uc3QgcmVuZGVyZXIgPSB0aGlzOyAgLy8vXG5cbiAgICBjYW52YXMucmVuZGVyKHJlbmRlcmVyLCBvZmZzZXRzTWF0cml4LCBub3JtYWxzTWF0cml4LCBwb3NpdGlvbk1hdHJpeCwgcm90YXRpb25zTWF0cml4LCBwcm9qZWN0aW9uTWF0cml4KTtcblxuICAgIGNvbnN0IHJlbmRlcmVyRGF0YSA9IHRoaXMuZ2V0UmVuZGVyZXJEYXRhKCksXG4gICAgICAgICAgY291bnQgPSByZW5kZXJlckRhdGEuZ2V0Q291bnQoKSxcbiAgICAgICAgICBpbmRleCA9IDAsXG4gICAgICAgICAgc3RhcnQgPSAwLFxuICAgICAgICAgIGZpbmlzaCA9IGNvdW50OyAvLy9cblxuICAgIHRoaXMudXNlVGV4dHVyZShpbmRleCwgY2FudmFzKTtcblxuICAgIGNhbnZhcy5kcmF3RWxlbWVudHMoc3RhcnQsIGZpbmlzaCk7XG4gIH1cblxuICBzdGF0aWMgZnJvbUltYWdlTWFwQW5kSW1hZ2VNYXBKU09OKGltYWdlTWFwLCBpbWFnZU1hcEpTT04sIGNhbnZhcykge1xuICAgIGNvbnN0IGltYWdlID0gaW1hZ2VNYXAsIC8vL1xuICAgICAgICAgIGluZGV4ID0gMCxcbiAgICAgICAgICByZXBlYXQgPSBmYWxzZTtcblxuICAgIGNhbnZhcy5jcmVhdGVUZXh0dXJlKGltYWdlLCBpbmRleCwgcmVwZWF0KTtcblxuICAgIGNvbnN0IGltYWdlTWFwVGV4dHVyZVJlbmRlcmVyID0gVGV4dHVyZVJlbmRlcmVyLmZyb21Ob3RoaW5nKEltYWdlTWFwVGV4dHVyZVJlbmRlcmVyLCBjYW52YXMsIGltYWdlTWFwSlNPTik7XG5cbiAgICByZXR1cm4gaW1hZ2VNYXBUZXh0dXJlUmVuZGVyZXI7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IE1hc2sgZnJvbSBcIi4vbWFza1wiO1xuaW1wb3J0IEVsZW1lbnQgZnJvbSBcIi4uL2VsZW1lbnRcIjtcbmltcG9ydCBDb2xvdXJSZW5kZXJlciBmcm9tIFwiLi4vcmVuZGVyZXIvY29sb3VyXCI7XG5pbXBvcnQgSW1hZ2VzVGV4dHVyZVJlbmRlcmVyIGZyb20gXCIuLi9yZW5kZXJlci90ZXh0dXJlL2ltYWdlc1wiO1xuaW1wb3J0IEltYWdlTWFwVGV4dHVyZVJlbmRlcmVyIGZyb20gXCIuLi9yZW5kZXJlci90ZXh0dXJlL2ltYWdlTWFwXCI7XG5cbmltcG9ydCB7IGVsZW1lbnRzRnJvbUNoaWxkRWxlbWVudHMgfSBmcm9tIFwiLi4vdXRpbGl0aWVzL2VsZW1lbnRcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUGFydCBleHRlbmRzIEVsZW1lbnQge1xuICBjb25zdHJ1Y3RvcihpbWFnZXMsIGltYWdlTWFwLCBpbWFnZU5hbWVzLCBpbWFnZVRpbGluZywgaW1hZ2VNYXBKU09OLCBjb2xvdXJSZW5kZXJlciwgdGV4dHVyZVJlbmRlcmVyKSB7XG4gICAgc3VwZXIoKTtcblxuICAgIHRoaXMuaW1hZ2VzID0gaW1hZ2VzO1xuICAgIHRoaXMuaW1hZ2VNYXAgPSBpbWFnZU1hcDtcbiAgICB0aGlzLmltYWdlTmFtZXMgPSBpbWFnZU5hbWVzO1xuICAgIHRoaXMuaW1hZ2VUaWxpbmcgPSBpbWFnZVRpbGluZztcbiAgICB0aGlzLmltYWdlTWFwSlNPTiA9IGltYWdlTWFwSlNPTjtcbiAgICB0aGlzLmNvbG91clJlbmRlcmVyID0gY29sb3VyUmVuZGVyZXI7XG4gICAgdGhpcy50ZXh0dXJlUmVuZGVyZXIgPSB0ZXh0dXJlUmVuZGVyZXI7XG4gIH1cbiAgXG4gIGluaXRpYWxpc2UoY2FudmFzLCBtYXJnaW5PZkVycm9yKSB7XG4gICAgY29uc3QgY29sb3VyUmVuZGVyZXIgPSBDb2xvdXJSZW5kZXJlci5mcm9tTm90aGluZyhjYW52YXMpLFxuICAgICAgICAgIGNoaWxkRWxlbWVudHMgPSB0aGlzLmdldENoaWxkRWxlbWVudHMoKSxcbiAgICAgICAgICBtYXNrcyA9IGVsZW1lbnRzRnJvbUNoaWxkRWxlbWVudHMoY2hpbGRFbGVtZW50cywgTWFzayk7XG5cbiAgICBsZXQgdGV4dHVyZVJlbmRlcmVyID0gbnVsbDtcblxuICAgIGlmICh0aGlzLmltYWdlcyAhPT0gbnVsbCkge1xuICAgICAgY29uc3QgaW1hZ2VzVGV4dHVyZVJlbmRlcmVyID0gSW1hZ2VzVGV4dHVyZVJlbmRlcmVyLmZyb21JbWFnZXNJbWFnZU5hbWVzQW5kSW1hZ2VUaWxpbmcodGhpcy5pbWFnZXMsIHRoaXMuaW1hZ2VOYW1lcywgdGhpcy5pbWFnZVRpbGluZywgY2FudmFzKTtcblxuICAgICAgdGV4dHVyZVJlbmRlcmVyID0gaW1hZ2VzVGV4dHVyZVJlbmRlcmVyOyAgLy8vXG4gICAgfVxuXG4gICAgaWYgKHRoaXMuaW1hZ2VNYXAgIT09IG51bGwpIHtcbiAgICAgIGNvbnN0IGltYWdlTWFwVGV4dHVyZVJlbmRlcmVyID0gSW1hZ2VNYXBUZXh0dXJlUmVuZGVyZXIuZnJvbUltYWdlTWFwQW5kSW1hZ2VNYXBKU09OKHRoaXMuaW1hZ2VNYXAsIHRoaXMuaW1hZ2VNYXBKU09OLCBjYW52YXMpO1xuXG4gICAgICB0ZXh0dXJlUmVuZGVyZXIgPSBpbWFnZU1hcFRleHR1cmVSZW5kZXJlcjsgIC8vL1xuICAgIH1cblxuICAgIGNoaWxkRWxlbWVudHMuZm9yRWFjaCgoY2hpbGRFbGVtZW50KSA9PiB7XG4gICAgICBjaGlsZEVsZW1lbnQuY3JlYXRlRmFjZXRzKG1hcmdpbk9mRXJyb3IpO1xuICAgIH0pO1xuXG4gICAgY2hpbGRFbGVtZW50cy5mb3JFYWNoKChjaGlsZEVsZW1lbnQpID0+IHtcbiAgICAgIGNoaWxkRWxlbWVudC5tYXNrRmFjZXRzKG1hc2tzLCBtYXJnaW5PZkVycm9yKTtcbiAgICB9KTtcblxuICAgIGNoaWxkRWxlbWVudHMuZm9yRWFjaCgoY2hpbGRFbGVtZW50KSA9PiB7XG4gICAgICBjaGlsZEVsZW1lbnQuYWRkRmFjZXRzKGNvbG91clJlbmRlcmVyLCB0ZXh0dXJlUmVuZGVyZXIpO1xuICAgIH0pO1xuXG4gICAgaWYgKGNvbG91clJlbmRlcmVyICE9PSBudWxsKSB7XG4gICAgICBjb2xvdXJSZW5kZXJlci5jcmVhdGVCdWZmZXJzKGNhbnZhcyk7XG4gICAgfVxuXG4gICAgaWYgKHRleHR1cmVSZW5kZXJlciAhPT0gbnVsbCkge1xuICAgICAgdGV4dHVyZVJlbmRlcmVyLmNyZWF0ZUJ1ZmZlcnMoY2FudmFzKTtcbiAgICB9XG5cbiAgICB0aGlzLmNvbG91clJlbmRlcmVyID0gY29sb3VyUmVuZGVyZXI7XG5cbiAgICB0aGlzLnRleHR1cmVSZW5kZXJlciA9IHRleHR1cmVSZW5kZXJlcjtcbiAgfVxuXG4gIHJlbmRlcihvZmZzZXRzTWF0cml4LCBub3JtYWxzTWF0cml4LCBwb3NpdGlvbk1hdHJpeCwgcm90YXRpb25zTWF0cml4LCBwcm9qZWN0aW9uTWF0cml4LCBjYW52YXMpIHtcbiAgICB0aGlzLmNvbG91clJlbmRlcmVyICYmIHRoaXMuY29sb3VyUmVuZGVyZXIucmVuZGVyKG9mZnNldHNNYXRyaXgsIG5vcm1hbHNNYXRyaXgsIHBvc2l0aW9uTWF0cml4LCByb3RhdGlvbnNNYXRyaXgsIHByb2plY3Rpb25NYXRyaXgsIGNhbnZhcyk7ICAvLy9cblxuICAgIHRoaXMudGV4dHVyZVJlbmRlcmVyICYmIHRoaXMudGV4dHVyZVJlbmRlcmVyLnJlbmRlcihvZmZzZXRzTWF0cml4LCBub3JtYWxzTWF0cml4LCBwb3NpdGlvbk1hdHJpeCwgcm90YXRpb25zTWF0cml4LCBwcm9qZWN0aW9uTWF0cml4LCBjYW52YXMpOyAgLy8vXG4gIH1cblxuICBzdGF0aWMgZnJvbVByb3BlcnRpZXMocHJvcGVydGllcykge1xuICAgIGNvbnN0IHsgaW1hZ2VzID0gbnVsbCwgaW1hZ2VNYXAgPSBudWxsLCBpbWFnZU5hbWVzID0gbnVsbCwgaW1hZ2VUaWxpbmcgPSBmYWxzZSwgaW1hZ2VNYXBKU09OID0gbnVsbCB9ID0gcHJvcGVydGllcyxcbiAgICAgICAgICBjb2xvdXJSZW5kZXJlciA9IG51bGwsICAvLy9cbiAgICAgICAgICB0ZXh0dXJlUmVuZGVyZXIgPSBudWxsLCAvLy9cbiAgICAgICAgICBwYXJ0ID0gRWxlbWVudC5mcm9tUHJvcGVydGllcyhQYXJ0LCBwcm9wZXJ0aWVzLCBpbWFnZXMsIGltYWdlTWFwLCBpbWFnZU5hbWVzLCBpbWFnZVRpbGluZywgaW1hZ2VNYXBKU09OLCBjb2xvdXJSZW5kZXJlciwgdGV4dHVyZVJlbmRlcmVyKTtcblxuICAgIHJldHVybiBwYXJ0O1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBFbGVtZW50IGZyb20gXCIuLi9lbGVtZW50XCI7XG5cbmltcG9ydCB7IERFR1JFRVNfVE9fUkFESUFOU19NVUxUSVBMSUVSIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuaW1wb3J0IHsgREVGQVVMVF9aX0ZBUiwgREVGQVVMVF9aX05FQVIsIERFRkFVTFRfRklFTERfT0ZfVklFVyB9IGZyb20gXCIuLi9kZWZhdWx0c1wiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDYW1lcmEgZXh0ZW5kcyBFbGVtZW50IHtcbiAgY29uc3RydWN0b3IoekZhciwgek5lYXIsIGZpZWxkT2ZWaWV3KSB7XG4gICAgc3VwZXIoKTtcblxuICAgIHRoaXMuekZhciA9IHpGYXI7XG4gICAgdGhpcy56TmVhciA9IHpOZWFyO1xuICAgIHRoaXMuZmllbGRPZlZpZXcgPSBmaWVsZE9mVmlldztcbiAgfVxuXG4gIGdldFpGYXIoKSB7XG4gICAgcmV0dXJuIHRoaXMuekZhcjtcbiAgfVxuXG4gIGdldFpOZWFyKCkge1xuICAgIHJldHVybiB0aGlzLnpOZWFyO1xuICB9XG5cbiAgZ2V0RmllbGRPZlZpZXcoKSB7XG4gICAgcmV0dXJuIHRoaXMuZmllbGRPZlZpZXc7XG4gIH1cblxuICBzdGF0aWMgZnJvbVByb3BlcnRpZXMoQ2xhc3MsIHByb3BlcnRpZXMsIC4uLnJlbWFpbmluZ0FyZ3VtZW50cykge1xuICAgIGxldCB7IGZpZWxkT2ZWaWV3ID0gREVGQVVMVF9GSUVMRF9PRl9WSUVXIH0gPSBwcm9wZXJ0aWVzO1xuXG4gICAgZmllbGRPZlZpZXcgKj0gREVHUkVFU19UT19SQURJQU5TX01VTFRJUExJRVI7IC8vL1xuXG4gICAgY29uc3QgeyB6RmFyID0gREVGQVVMVF9aX0ZBUiwgek5lYXIgPSBERUZBVUxUX1pfTkVBUiB9ID0gcHJvcGVydGllcyxcbiAgICAgICAgICBjYW1lcmEgPSBFbGVtZW50LmZyb21Qcm9wZXJ0aWVzKENsYXNzLCBwcm9wZXJ0aWVzLCB6RmFyLCB6TmVhciwgZmllbGRPZlZpZXcsIC4uLnJlbWFpbmluZ0FyZ3VtZW50cyk7XG5cbiAgICByZXR1cm4gY2FtZXJhO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmV4cG9ydCBjb25zdCBXSEVFTF9FVkVOVF9UWVBFID0gXCJ3aGVlbFwiO1xuZXhwb3J0IGNvbnN0IEtFWVVQX0VWRU5UX1RZUEUgPSBcImtleXVwXCI7XG5leHBvcnQgY29uc3QgS0VZRE9XTl9FVkVOVF9UWVBFID0gXCJrZXlkb3duXCI7XG5leHBvcnQgY29uc3QgTU9VU0VVUF9FVkVOVF9UWVBFID0gXCJtb3VzZXVwXCI7XG5leHBvcnQgY29uc3QgTU9VU0VET1dOX0VWRU5UX1RZUEUgPSBcIm1vdXNlZG93blwiO1xuZXhwb3J0IGNvbnN0IE1PVVNFTU9WRV9FVkVOVF9UWVBFID0gXCJtb3VzZW1vdmVcIjtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsga2V5Q29kZXMgfSBmcm9tIFwibmVjZXNzYXJ5XCI7XG5cbmltcG9ydCB7IEtFWVVQX0VWRU5UX1RZUEUsIEtFWURPV05fRVZFTlRfVFlQRSB9IGZyb20gXCIuLi9ldmVudFR5cGVzXCI7XG5cbmNvbnN0IHsgRVNDQVBFX0tFWV9DT0RFLCBTSElGVF9LRVlfQ09ERSB9ID0ga2V5Q29kZXM7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEtleUV2ZW50cyB7XG4gIGNvbnN0cnVjdG9yKGhhbmRsZXJzLCBzaGlmdEtleURvd24pIHtcbiAgICB0aGlzLmhhbmRsZXJzID0gaGFuZGxlcnM7XG4gICAgdGhpcy5zaGlmdEtleURvd24gPSBzaGlmdEtleURvd247XG4gIH1cblxuICBnZXRIYW5kbGVycygpIHtcbiAgICByZXR1cm4gdGhpcy5oYW5kbGVycztcbiAgfVxuXG4gIGlzU2hpZnRLZXlEb3duKCkge1xuICAgIHJldHVybiB0aGlzLnNoaWZ0S2V5RG93bjtcbiAgfVxuXG4gIGtleVVwRXZlbnRMaXN0ZW5lciA9IChldmVudCkgPT4ge1xuICAgIGNvbnN0IHsga2V5Q29kZSB9ID0gZXZlbnQ7XG5cbiAgICBpZiAoa2V5Q29kZSA9PT0gU0hJRlRfS0VZX0NPREUpIHtcbiAgICAgIHRoaXMuc2hpZnRLZXlEb3duID0gZmFsc2U7XG5cbiAgICAgIHRoaXMuaGFuZGxlcnMuZm9yRWFjaCgoaGFuZGxlcikgPT4ge1xuICAgICAgICBoYW5kbGVyKHRoaXMuc2hpZnRLZXlEb3duKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIGtleURvd25FdmVudExpc3RlbmVyID0gKGV2ZW50KSA9PiB7XG4gICAgY29uc3QgeyBrZXlDb2RlIH0gPSBldmVudDtcblxuICAgIGlmIChrZXlDb2RlID09PSBTSElGVF9LRVlfQ09ERSkge1xuICAgICAgdGhpcy5zaGlmdEtleURvd24gPSB0cnVlO1xuXG4gICAgICB0aGlzLmhhbmRsZXJzLmZvckVhY2goKGhhbmRsZXIpID0+IHtcbiAgICAgICAgaGFuZGxlcih0aGlzLnNoaWZ0S2V5RG93bik7XG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBhZGRTaGlmdEtleUhhbmRsZXIoc2hpZnRLZXlIYW5kbGVyKSB7XG4gICAgY29uc3QgaGFuZGxlciA9IHNoaWZ0S2V5SGFuZGxlcjsgIC8vL1xuXG4gICAgdGhpcy5oYW5kbGVycy5wdXNoKGhhbmRsZXIpO1xuICB9XG5cbiAgYWRkRXNjYXBlS2V5RG93bkhhbmRsZXIoZXNjYXBlS2V5RG93bkhhbmRsZXIpIHtcbiAgICBjb25zdCBkb2N1bWVudERPTUVsZW1lbnQgPSBkb2N1bWVudC5kb2N1bWVudEVsZW1lbnQ7ICAvLy9cblxuICAgIGRvY3VtZW50RE9NRWxlbWVudC5hZGRFdmVudExpc3RlbmVyKEtFWURPV05fRVZFTlRfVFlQRSwgKGV2ZW50KSA9PiB7XG4gICAgICBjb25zdCB7IGtleUNvZGUgfSA9IGV2ZW50O1xuXG4gICAgICBpZiAoa2V5Q29kZSA9PT0gRVNDQVBFX0tFWV9DT0RFKSB7XG4gICAgICAgIGVzY2FwZUtleURvd25IYW5kbGVyKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBpbml0aWFsaXNlKCkge1xuICAgIGNvbnN0IGRvY3VtZW50RE9NRWxlbWVudCA9IGRvY3VtZW50LmRvY3VtZW50RWxlbWVudDsgIC8vL1xuXG4gICAgZG9jdW1lbnRET01FbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoS0VZVVBfRVZFTlRfVFlQRSwgdGhpcy5rZXlVcEV2ZW50TGlzdGVuZXIpO1xuXG4gICAgZG9jdW1lbnRET01FbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoS0VZRE9XTl9FVkVOVF9UWVBFLCB0aGlzLmtleURvd25FdmVudExpc3RlbmVyKTtcbiAgfVxuXG4gIHN0YXRpYyBmcm9tTm90aGluZygpIHtcbiAgICBjb25zdCBoYW5kbGVycyA9IFtdLFxuICAgICAgICAgIHNoaWZ0S2V5RG93biA9IGZhbHNlLCAgLy8vXG4gICAgICAgICAga2V5RXZlbnRzID0gbmV3IEtleUV2ZW50cyhoYW5kbGVycywgc2hpZnRLZXlEb3duKTtcblxuICAgIHJldHVybiBrZXlFdmVudHM7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgV0hFRUxfRVZFTlRfVFlQRSwgTU9VU0VVUF9FVkVOVF9UWVBFLCBNT1VTRURPV05fRVZFTlRfVFlQRSwgTU9VU0VNT1ZFX0VWRU5UX1RZUEUgfSBmcm9tIFwiLi4vZXZlbnRUeXBlc1wiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBNb3VzZUV2ZW50cyB7XG4gIGNvbnN0cnVjdG9yKGhhbmRsZXJzTWFwLCBtb3VzZURvd24pIHtcbiAgICB0aGlzLmhhbmRsZXJzTWFwID0gaGFuZGxlcnNNYXA7XG4gICAgdGhpcy5tb3VzZURvd24gPSBtb3VzZURvd247XG4gIH1cblxuICB3aGVlbEV2ZW50TGlzdGVuZXIgPSAoZXZlbnQpID0+IHtcbiAgICBjb25zdCBoYW5kbGVycyA9IHRoaXMuaGFuZGxlcnNNYXBbIFdIRUVMX0VWRU5UX1RZUEUgXSxcbiAgICAgICAgICBtb3VzZVdoZWVsRGVsdGEgPSBtb3VzZVdoZWVsRGVsdGFGcm9tRXZlbnQoZXZlbnQpO1xuXG4gICAgaGFuZGxlcnMuZm9yRWFjaCgoaGFuZGxlcikgPT4ge1xuICAgICAgaGFuZGxlcihtb3VzZVdoZWVsRGVsdGEpO1xuICAgIH0pO1xuXG4gICAgZXZlbnQucHJldmVudERlZmF1bHQoKTtcbiAgfVxuXG4gIG1vdXNlRXZlbnRMaXN0ZW5lciA9IChldmVudCwgZXZlbnRUeXBlKSA9PiB7XG4gICAgY29uc3QgaGFuZGxlcnMgPSB0aGlzLmhhbmRsZXJzTWFwW2V2ZW50VHlwZV0sXG4gICAgICAgICAgbW91c2VDb29yZGluYXRlcyA9IG1vdXNlQ29vcmRpbmF0ZXNGcm9tRXZlbnQoZXZlbnQpO1xuXG4gICAgaGFuZGxlcnMuZm9yRWFjaCgoaGFuZGxlcikgPT4ge1xuICAgICAgaGFuZGxlcihtb3VzZUNvb3JkaW5hdGVzLCB0aGlzLm1vdXNlRG93bik7XG4gICAgfSk7XG5cbiAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICB9XG5cbiAgbW91c2VVcEV2ZW50TGlzdGVuZXIgPSAoZXZlbnQpID0+IHtcbiAgICB0aGlzLm1vdXNlRG93biA9IGZhbHNlO1xuXG4gICAgdGhpcy5tb3VzZUV2ZW50TGlzdGVuZXIoZXZlbnQsIE1PVVNFVVBfRVZFTlRfVFlQRSk7XG4gIH1cblxuXHRtb3VzZURvd25FdmVudExpc3RlbmVyID0gKGV2ZW50KSA9PiB7XG4gICAgdGhpcy5tb3VzZURvd24gPSB0cnVlO1xuXG4gICAgdGhpcy5tb3VzZUV2ZW50TGlzdGVuZXIoZXZlbnQsIE1PVVNFRE9XTl9FVkVOVF9UWVBFKTtcbiAgfVxuXG5cdG1vdXNlTW92ZUV2ZW50TGlzdGVuZXIgPSAoZXZlbnQpID0+IHtcbiAgICB0aGlzLm1vdXNlRXZlbnRMaXN0ZW5lcihldmVudCwgTU9VU0VNT1ZFX0VWRU5UX1RZUEUpO1xuICB9XG5cbiAgYWRkTW91c2VVcEhhbmRsZXIobW91c2VVcEhhbmRsZXIpIHtcbiAgICBjb25zdCBtb3VzZVVwSGFuZGxlcnMgPSB0aGlzLmhhbmRsZXJzTWFwWyBNT1VTRVVQX0VWRU5UX1RZUEUgXTtcblxuICAgIG1vdXNlVXBIYW5kbGVycy5wdXNoKG1vdXNlVXBIYW5kbGVyKTtcbiAgfVxuXG4gIGFkZE1vdXNlRG93bkhhbmRsZXIobW91c2VEb3duSGFuZGxlcikge1xuICAgIGNvbnN0IG1vdXNlRG93bkhhbmRsZXJzID0gdGhpcy5oYW5kbGVyc01hcFsgTU9VU0VET1dOX0VWRU5UX1RZUEUgXTtcblxuICAgIG1vdXNlRG93bkhhbmRsZXJzLnB1c2gobW91c2VEb3duSGFuZGxlcik7XG4gIH1cblxuICBhZGRNb3VzZU1vdmVIYW5kbGVyKG1vdXNlTW92ZUhhbmRsZXIpIHtcbiAgICBjb25zdCBtb3VzZU1vdmVIYW5kbGVycyA9IHRoaXMuaGFuZGxlcnNNYXBbIE1PVVNFTU9WRV9FVkVOVF9UWVBFIF07XG5cbiAgICBtb3VzZU1vdmVIYW5kbGVycy5wdXNoKG1vdXNlTW92ZUhhbmRsZXIpO1xuICB9XG5cbiAgYWRkTW91c2VXaGVlbEhhbmRsZXIobW91c2VXaGVlbEhhbmRsZXIpIHtcbiAgICBjb25zdCBtb3VzZVdoZWVsSGFuZGxlcnMgPSB0aGlzLmhhbmRsZXJzTWFwWyBXSEVFTF9FVkVOVF9UWVBFIF07XG5cbiAgICBtb3VzZVdoZWVsSGFuZGxlcnMucHVzaChtb3VzZVdoZWVsSGFuZGxlcik7XG4gIH1cblxuICBpbml0aWFsaXNlKGNhbnZhcykge1xuICAgICAgY29uc3QgY2FudmFzRE9NRWxlbWVudCA9IGNhbnZhcy5nZXRET01FbGVtZW50KCk7XG5cbiAgICB0aGlzLmhhbmRsZXJzTWFwWyBXSEVFTF9FVkVOVF9UWVBFIF0gPSBbXTtcbiAgICB0aGlzLmhhbmRsZXJzTWFwWyBNT1VTRVVQX0VWRU5UX1RZUEUgXSA9IFtdO1xuICAgIHRoaXMuaGFuZGxlcnNNYXBbIE1PVVNFRE9XTl9FVkVOVF9UWVBFIF0gPSBbXTtcbiAgICB0aGlzLmhhbmRsZXJzTWFwWyBNT1VTRU1PVkVfRVZFTlRfVFlQRSBdID0gW107XG5cbiAgICBjYW52YXNET01FbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoV0hFRUxfRVZFTlRfVFlQRSwgdGhpcy53aGVlbEV2ZW50TGlzdGVuZXIpO1xuICAgIGNhbnZhc0RPTUVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihNT1VTRVVQX0VWRU5UX1RZUEUsIHRoaXMubW91c2VVcEV2ZW50TGlzdGVuZXIpO1xuICAgIGNhbnZhc0RPTUVsZW1lbnQuYWRkRXZlbnRMaXN0ZW5lcihNT1VTRURPV05fRVZFTlRfVFlQRSwgdGhpcy5tb3VzZURvd25FdmVudExpc3RlbmVyKTtcbiAgICBjYW52YXNET01FbGVtZW50LmFkZEV2ZW50TGlzdGVuZXIoTU9VU0VNT1ZFX0VWRU5UX1RZUEUsIHRoaXMubW91c2VNb3ZlRXZlbnRMaXN0ZW5lcik7XG4gIH1cblxuICBzdGF0aWMgZnJvbU5vdGhpbmcoKSB7XG4gICAgY29uc3QgaGFuZGxlcnNNYXAgPSB7fSxcbiAgICAgICAgICBtb3VzZURvd24gPSBmYWxzZSwgIC8vL1xuXHRcdFx0XHRcdG1vdXNlRXZlbnRzID0gbmV3IE1vdXNlRXZlbnRzKGhhbmRsZXJzTWFwLCBtb3VzZURvd24pO1xuXG4gICAgcmV0dXJuIG1vdXNlRXZlbnRzO1xuICB9XG59XG5cbmZ1bmN0aW9uIG1vdXNlV2hlZWxEZWx0YUZyb21FdmVudChldmVudCkge1xuICBjb25zdCB7IHdoZWVsRGVsdGEgfSA9IGV2ZW50LFxuICAgICAgICBtb3VzZVdoZWVsRGVsdGEgPSBNYXRoLm1heCgtMSwgTWF0aC5taW4oMSwgd2hlZWxEZWx0YSkpOyAvLy9cblxuICByZXR1cm4gbW91c2VXaGVlbERlbHRhO1xufVxuXG5mdW5jdGlvbiBtb3VzZUNvb3JkaW5hdGVzRnJvbUV2ZW50KGV2ZW50KSB7XG4gIGNvbnN0IHsgdGFyZ2V0LCBjbGllbnRYLCBjbGllbnRZIH0gPSBldmVudCxcbiAgICAgICAgY2FudmFzRE9NRWxlbWVudCA9IHRhcmdldCwgIC8vL1xuICAgICAgICBib3VuZGluZ0NsaWVudFJlY3QgPSBjYW52YXNET01FbGVtZW50LmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpLFxuICAgICAgICB7IHRvcCwgbGVmdCB9ID0gYm91bmRpbmdDbGllbnRSZWN0LFxuICAgICAgICBtb3VzZUNvb3JkaW5hdGVzID0gW1xuICAgICAgICAgIGNsaWVudFggLSBsZWZ0LFxuICAgICAgICAgIHRvcCAtIGNsaWVudFlcbiAgICAgICAgXTtcblxuICByZXR1cm4gbW91c2VDb29yZGluYXRlcztcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IEtleUV2ZW50cyBmcm9tIFwiLi9rZXlFdmVudHNcIjtcbmltcG9ydCBNb3VzZUV2ZW50cyBmcm9tIFwiLi9tb3VzZUV2ZW50c1wiO1xuXG5pbXBvcnQgeyB6ZXJvMiwgc3VidHJhY3QyIH0gZnJvbSBcIi4uL21hdGhzL3ZlY3RvclwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBVc2VySW5wdXQge1xuICBjb25zdHJ1Y3RvcihoYW5kbGVycywga2V5RXZlbnRzLCBtb3VzZUV2ZW50cywgbW91c2VDb29yZGluYXRlcywgcHJldmlvdXNNb3VzZUNvb3JkaW5hdGVzKSB7XG4gICAgdGhpcy5oYW5kbGVycyA9IGhhbmRsZXJzO1xuICAgIHRoaXMua2V5RXZlbnRzID0ga2V5RXZlbnRzO1xuICAgIHRoaXMubW91c2VFdmVudHMgPSBtb3VzZUV2ZW50cztcbiAgICB0aGlzLm1vdXNlQ29vcmRpbmF0ZXMgPSBtb3VzZUNvb3JkaW5hdGVzO1xuICAgIHRoaXMucHJldmlvdXNNb3VzZUNvb3JkaW5hdGVzID0gcHJldmlvdXNNb3VzZUNvb3JkaW5hdGVzO1xuICB9XG5cbiAgbW91c2VNb3ZlSGFuZGxlcihtb3VzZUNvb3JkaW5hdGVzLCBtb3VzZURvd24sIGNhbnZhcykge1xuICAgIHRoaXMucHJldmlvdXNNb3VzZUNvb3JkaW5hdGVzID0gdGhpcy5tb3VzZUNvb3JkaW5hdGVzOyAgLy8vXG5cbiAgICB0aGlzLm1vdXNlQ29vcmRpbmF0ZXMgPSBtb3VzZUNvb3JkaW5hdGVzO1xuXG4gICAgaWYgKHRoaXMucHJldmlvdXNNb3VzZUNvb3JkaW5hdGVzID09PSBudWxsKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKG1vdXNlRG93bikge1xuICAgICAgY29uc3QgbW91c2VXaGVlbERlbHRhID0gMCwgIC8vL1xuICAgICAgICAgICAgc2hpZnRLZXlEb3duID0gdGhpcy5rZXlFdmVudHMuaXNTaGlmdEtleURvd24oKSxcbiAgICAgICAgICAgIHJlbGF0aXZlTW91c2VDb29yZGluYXRlcyA9IHN1YnRyYWN0Mih0aGlzLm1vdXNlQ29vcmRpbmF0ZXMsIHRoaXMucHJldmlvdXNNb3VzZUNvb3JkaW5hdGVzKTtcblxuICAgICAgdGhpcy5oYW5kbGVycy5mb3JFYWNoKChoYW5kbGVyKSA9PiB7XG4gICAgICAgIGhhbmRsZXIocmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzLCBtb3VzZVdoZWVsRGVsdGEsIHNoaWZ0S2V5RG93bik7XG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBtb3VzZVdoZWVsSGFuZGxlcihtb3VzZVdoZWVsRGVsdGEsIGNhbnZhcykge1xuICAgIGNvbnN0IHNoaWZ0S2V5RG93biA9IHRoaXMua2V5RXZlbnRzLmlzU2hpZnRLZXlEb3duKCksXG4gICAgICAgICAgcmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzID0gemVybzIoKTtcblxuICAgIHRoaXMuaGFuZGxlcnMuZm9yRWFjaCgoaGFuZGxlcikgPT4ge1xuICAgICAgaGFuZGxlcihyZWxhdGl2ZU1vdXNlQ29vcmRpbmF0ZXMsIG1vdXNlV2hlZWxEZWx0YSwgc2hpZnRLZXlEb3duKTtcbiAgICB9KTtcbiAgfVxuXG4gIGFkZFVzZXJJbnB1dEhhbmRsZXIodXNlcklucHV0SGFuZGxlcikge1xuICAgIGNvbnN0IGhhbmRsZXIgPSB1c2VySW5wdXRIYW5kbGVyOyAvLy9cblxuICAgIHRoaXMuaGFuZGxlcnMucHVzaChoYW5kbGVyKTtcbiAgfVxuXG4gIGFkZEVzY2FwZUtleURvd25IYW5kbGVyKGVzY2FwZUtleURvd25IYW5kbGVyKSB7IHRoaXMua2V5RXZlbnRzLmFkZEVzY2FwZUtleURvd25IYW5kbGVyKGVzY2FwZUtleURvd25IYW5kbGVyKTsgfVxuXG4gIGluaXRpYWxpc2UoY2FudmFzKSB7XG4gICAgY29uc3QgbW91c2VNb3ZlSGFuZGxlciA9IHRoaXMubW91c2VNb3ZlSGFuZGxlci5iaW5kKHRoaXMpLFxuICAgICAgICAgIG1vdXNlV2hlZWxIYW5kbGVyID0gdGhpcy5tb3VzZVdoZWVsSGFuZGxlci5iaW5kKHRoaXMpO1xuXG4gICAgdGhpcy5rZXlFdmVudHMuaW5pdGlhbGlzZSgpO1xuXG4gICAgdGhpcy5tb3VzZUV2ZW50cy5pbml0aWFsaXNlKGNhbnZhcyk7XG5cbiAgICB0aGlzLm1vdXNlRXZlbnRzLmFkZE1vdXNlTW92ZUhhbmRsZXIobW91c2VNb3ZlSGFuZGxlcik7XG5cbiAgICB0aGlzLm1vdXNlRXZlbnRzLmFkZE1vdXNlV2hlZWxIYW5kbGVyKG1vdXNlV2hlZWxIYW5kbGVyKTtcbiAgfVxuXG4gIHN0YXRpYyBmcm9tTm90aGluZygpIHtcbiAgICBjb25zdCBoYW5kbGVycyA9IFtdLFxuICAgICAgICAgIGtleUV2ZW50cyA9IEtleUV2ZW50cy5mcm9tTm90aGluZygpLFxuICAgICAgICAgIG1vdXNlRXZlbnRzID0gTW91c2VFdmVudHMuZnJvbU5vdGhpbmcoKSxcbiAgICAgICAgICBtb3VzZUNvb3JkaW5hdGVzID0gbnVsbCwgIC8vL1xuICAgICAgICAgIHByZXZpb3VzTW91c2VDb29yZGluYXRlcyA9IG51bGwsICAvLy9cbiAgICAgICAgICB1c2VySW5wdXQgPSBuZXcgVXNlcklucHV0KGhhbmRsZXJzLCBrZXlFdmVudHMsIG1vdXNlRXZlbnRzLCBtb3VzZUNvb3JkaW5hdGVzLCBwcmV2aW91c01vdXNlQ29vcmRpbmF0ZXMpO1xuXG4gICAgcmV0dXJuIHVzZXJJbnB1dDtcbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgUGFydCBmcm9tIFwiLi4vZWxlbWVudC9wYXJ0XCI7XG5pbXBvcnQgQ2FtZXJhIGZyb20gXCIuLi9lbGVtZW50L2NhbWVyYVwiO1xuaW1wb3J0IEVsZW1lbnQgZnJvbSBcIi4uL2VsZW1lbnRcIjtcbmltcG9ydCBVc2VySW5wdXQgZnJvbSBcIi4uL21pc2NlbGxhbmVvdXMvdXNlcklucHV0XCI7XG5cbmltcG9ydCB7IHplcm8yIH0gZnJvbSBcIi4uL21hdGhzL3ZlY3RvclwiO1xuaW1wb3J0IHsgREVGQVVMVF9NQVJHSU5fT0ZfRVJST1IsIERFRkFVTFRfQkFDS0dST1VORF9DT0xPVVIgfSBmcm9tIFwiLi4vZGVmYXVsdHNcIjtcbmltcG9ydCB7IGVsZW1lbnRGcm9tQ2hpbGRFbGVtZW50cywgZWxlbWVudHNGcm9tQ2hpbGRFbGVtZW50cyB9IGZyb20gXCIuLi91dGlsaXRpZXMvZWxlbWVudFwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBTY2VuZSBleHRlbmRzIEVsZW1lbnQge1xuICBjb25zdHJ1Y3RvcihwYXJ0cywgY2FtZXJhLCBjYW52YXMsIGNvbG91cikge1xuICAgIHN1cGVyKCk7XG5cbiAgICB0aGlzLnBhcnRzID0gcGFydHM7XG4gICAgdGhpcy5jYW1lcmEgPSBjYW1lcmE7XG4gICAgdGhpcy5jYW52YXMgPSBjYW52YXM7XG4gICAgdGhpcy5jb2xvdXIgPSBjb2xvdXI7XG4gIH1cblxuICBnZXRQYXJ0cygpIHtcbiAgICByZXR1cm4gdGhpcy5wYXJ0cztcbiAgfVxuXG4gIGdldENhbWVyYSgpIHtcbiAgICByZXR1cm4gdGhpcy5jYW1lcmE7XG4gIH1cblxuICBnZXRDYW52YXMoKSB7XG4gICAgcmV0dXJuIHRoaXMuY2FudmFzO1xuICB9XG5cbiAgZ2V0Q29sb3VyKCkge1xuICAgIHJldHVybiB0aGlzLmNvbG91cjtcbiAgfVxuXG4gIGVzY2FwZUtleURvd25IYW5kbGVyID0gKCkgPT4ge1xuICAgIHRoaXMuY2FtZXJhLnJlc2V0KCk7XG5cbiAgICB0aGlzLndpbmRvd1Jlc2l6ZUhhbmRsZXIoKTsgLy8vXG4gIH1cblxuICB3aW5kb3dSZXNpemVIYW5kbGVyID0gKCkgPT4ge1xuICAgIGNvbnN0IGNsaWVudFdpZHRoID0gdGhpcy5jYW52YXMuZ2V0Q2xpZW50V2lkdGgoKSxcbiAgICAgICAgICBjbGllbnRIZWlnaHQgPSB0aGlzLmNhbnZhcy5nZXRDbGllbnRIZWlnaHQoKSxcbiAgICAgICAgICB3aWR0aCA9IGNsaWVudFdpZHRoLCAgLy8vXG4gICAgICAgICAgaGVpZ2h0ID0gY2xpZW50SGVpZ2h0O1xuXG4gICAgdGhpcy5jYW52YXMucmVzaXplKHdpZHRoLCBoZWlnaHQpO1xuXG4gICAgY29uc3QgcmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzID0gemVybzIoKSwgLy8vXG4gICAgICAgICAgbW91c2VXaGVlbERlbHRhID0gMCwgIC8vL1xuICAgICAgICAgIHNoaWZ0S2V5RG93biA9IGZhbHNlOyAvLy9cblxuICAgIHRoaXMudXNlcklucHV0SGFuZGxlcihyZWxhdGl2ZU1vdXNlQ29vcmRpbmF0ZXMsIG1vdXNlV2hlZWxEZWx0YSwgc2hpZnRLZXlEb3duKTtcbiAgfVxuXG4gIHVzZXJJbnB1dEhhbmRsZXIgPSAocmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzLCBtb3VzZVdoZWVsRGVsdGEsIHNoaWZ0S2V5RG93bikgPT4ge1xuICAgIGNvbnN0IHJlbmRlciA9IHRoaXMucmVuZGVyLmJpbmQodGhpcyk7XG5cbiAgICB0aGlzLmNhbWVyYS51cGRhdGUocmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzLCBtb3VzZVdoZWVsRGVsdGEsIHNoaWZ0S2V5RG93biwgdGhpcy5jYW52YXMsIHJlbmRlcik7XG4gIH1cblxuICBpbml0aWFsaXNlKGNhbnZhcywgbWFyZ2luT2ZFcnJvcikge1xuICAgIGNvbnN0IHVzZXJJbnB1dCA9IFVzZXJJbnB1dC5mcm9tTm90aGluZygpO1xuXG4gICAgdGhpcy5wYXJ0cy5mb3JFYWNoKChwYXJ0KSA9PiB7XG4gICAgICBwYXJ0LmluaXRpYWxpc2UoY2FudmFzLCBtYXJnaW5PZkVycm9yKTtcbiAgICB9KTtcblxuICAgIHVzZXJJbnB1dC5pbml0aWFsaXNlKGNhbnZhcyk7XG5cbiAgICB1c2VySW5wdXQuYWRkVXNlcklucHV0SGFuZGxlcih0aGlzLnVzZXJJbnB1dEhhbmRsZXIpO1xuXG4gICAgdXNlcklucHV0LmFkZEVzY2FwZUtleURvd25IYW5kbGVyKHRoaXMuZXNjYXBlS2V5RG93bkhhbmRsZXIpO1xuXG4gICAgd2luZG93Lm9ucmVzaXplID0gdGhpcy53aW5kb3dSZXNpemVIYW5kbGVyO1xuXG4gICAgdGhpcy53aW5kb3dSZXNpemVIYW5kbGVyKCk7IC8vL1xuICB9XG5cbiAgcmVuZGVyKG9mZnNldHNNYXRyaXgsIG5vcm1hbHNNYXRyaXgsIHBvc2l0aW9uTWF0cml4LCByb3RhdGlvbnNNYXRyaXgsIHByb2plY3Rpb25NYXRyaXgpIHtcbiAgICB0aGlzLmNhbnZhcy5jbGVhcih0aGlzLmNvbG91cik7XG5cbiAgICB0aGlzLnBhcnRzLmZvckVhY2goKHBhcnQpID0+IHtcbiAgICAgIHBhcnQucmVuZGVyKG9mZnNldHNNYXRyaXgsIG5vcm1hbHNNYXRyaXgsIHBvc2l0aW9uTWF0cml4LCByb3RhdGlvbnNNYXRyaXgsIHByb2plY3Rpb25NYXRyaXgsIHRoaXMuY2FudmFzKTtcbiAgICB9KTtcbiAgfVxuXG4gIHN0YXRpYyBmcm9tUHJvcGVydGllcyhwcm9wZXJ0aWVzKSB7XG4gICAgY29uc3QgeyBjYW52YXMsIGNoaWxkRWxlbWVudHMsIGJhY2tncm91bmRDb2xvdXIgPSBERUZBVUxUX0JBQ0tHUk9VTkRfQ09MT1VSIH0gPSBwcm9wZXJ0aWVzLFxuICAgICAgICAgIHBhcnRzID0gZWxlbWVudHNGcm9tQ2hpbGRFbGVtZW50cyhjaGlsZEVsZW1lbnRzLCBQYXJ0KSxcbiAgICAgICAgICBjYW1lcmEgPSBlbGVtZW50RnJvbUNoaWxkRWxlbWVudHMoY2hpbGRFbGVtZW50cywgQ2FtZXJhKSxcbiAgICAgICAgICBjb2xvdXIgPSBiYWNrZ3JvdW5kQ29sb3VyLCAgLy9cbiAgICAgICAgICBzY2VuZSA9IEVsZW1lbnQuZnJvbVByb3BlcnRpZXMoU2NlbmUsIHByb3BlcnRpZXMsIHBhcnRzLCBjYW1lcmEsIGNhbnZhcywgY29sb3VyKSxcbiAgICAgICAgICBtYXJnaW5PZkVycm9yID0gREVGQVVMVF9NQVJHSU5fT0ZfRVJST1I7XG5cbiAgICBzY2VuZS5pbml0aWFsaXNlKGNhbnZhcywgbWFyZ2luT2ZFcnJvcik7XG5cbiAgICByZXR1cm4gc2NlbmU7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgcm90YXRpb25zTWF0cml4RnJvbUFuZ2xlcyB9IGZyb20gXCIuLi91dGlsaXRpZXMvbWF0cml4XCI7XG5pbXBvcnQgeyByZWZsZWN0MywgdHJ1bmNhdGU0LCB0cmFuc2Zvcm00IH0gZnJvbSBcIi4uL21hdGhzL3ZlY3RvclwiO1xuXG5leHBvcnQgZnVuY3Rpb24gcmVsYXRpdmVPZmZzZXRzRnJvbUFuZ2xlc0FuZERpcmVjdGlvbnMoYW5nbGVzLCBkaXJlY3Rpb25zKSB7XG4gIGFuZ2xlcyA9IHJlZmxlY3QzKGFuZ2xlcyk7ICAvLy9cblxuICBjb25zdCByZXZlcnNlT3JkZXIgPSB0cnVlLFxuICAgICAgICByb3RhdGlvbnNNYXRyaXggPSByb3RhdGlvbnNNYXRyaXhGcm9tQW5nbGVzKGFuZ2xlcywgcmV2ZXJzZU9yZGVyKTtcblxuICBsZXQgcmVsYXRpdmVPZmZzZXRzID0gdHJhbnNmb3JtNChkaXJlY3Rpb25zLCByb3RhdGlvbnNNYXRyaXgpO1xuXG4gIHJlbGF0aXZlT2Zmc2V0cyA9IHRydW5jYXRlNChyZWxhdGl2ZU9mZnNldHMpO1xuXG4gIHJldHVybiByZWxhdGl2ZU9mZnNldHM7XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IGFkZDMsIHNjYWxlMiwgcmVmbGVjdDIgfSBmcm9tIFwiLi4vbWF0aHMvdmVjdG9yXCI7XG5pbXBvcnQgeyByZWxhdGl2ZU9mZnNldHNGcm9tQW5nbGVzQW5kRGlyZWN0aW9ucyB9IGZyb20gXCIuLi91dGlsaXRpZXMvb2Zmc2V0c1wiO1xuaW1wb3J0IHsgTU9VU0VfV0hFRUxfREVMVEFfTVVMVElQTElFUiwgUkVMQVRJVkVfTU9VU0VfQ09PUkRJTkFURVNfTVVMVElQTElFUiB9IGZyb20gXCIuLi9jb25zdGFudHNcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgUGFuIHtcbiAgY29uc3RydWN0b3Iob2Zmc2V0cywgbW91c2VXaGVlbERlbHRhTXVsdGlwbGllciwgcmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzTXVsdGlwbGllcikge1xuICAgIHRoaXMub2Zmc2V0cyA9IG9mZnNldHM7XG4gICAgdGhpcy5tb3VzZVdoZWVsRGVsdGFNdWx0aXBsaWVyID0gbW91c2VXaGVlbERlbHRhTXVsdGlwbGllcjtcbiAgICB0aGlzLnJlbGF0aXZlTW91c2VDb29yZGluYXRlc011bHRpcGxpZXIgPSByZWxhdGl2ZU1vdXNlQ29vcmRpbmF0ZXNNdWx0aXBsaWVyO1xuICB9XG5cbiAgZ2V0T2Zmc2V0cygpIHtcbiAgICByZXR1cm4gdGhpcy5vZmZzZXRzO1xuICB9XG5cbiAgZ2V0RGVsdGFNdWx0aXBsaWVyKCkge1xuICAgIHJldHVybiB0aGlzLm1vdXNlV2hlZWxEZWx0YU11bHRpcGxpZXI7XG4gIH1cblxuICBnZXRSZWxhdGl2ZU1vdXNlQ29vcmRpbmF0ZXNNdWx0aXBsaWVyKCkge1xuICAgIHJldHVybiB0aGlzLnJlbGF0aXZlTW91c2VDb29yZGluYXRlc011bHRpcGxpZXI7XG4gIH1cblxuICB1cGRhdGVPZmZzZXRzKHJlbGF0aXZlTW91c2VDb29yZGluYXRlcywgbW91c2VXaGVlbERlbHRhLCBhbmdsZXMpIHtcbiAgICBtb3VzZVdoZWVsRGVsdGEgPSBtb3VzZVdoZWVsRGVsdGEgKiB0aGlzLm1vdXNlV2hlZWxEZWx0YU11bHRpcGxpZXI7IC8vL1xuXG4gICAgcmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzID0gc2NhbGUyKHJlbGF0aXZlTW91c2VDb29yZGluYXRlcywgdGhpcy5yZWxhdGl2ZU1vdXNlQ29vcmRpbmF0ZXNNdWx0aXBsaWVyKTsgLy8vXG5cbiAgICBjb25zdCBzY2FsZWRSZWZsZWN0ZWRSZWxhdGl2ZU1vdXNlQ29vcmRpbmF0ZXMgPSByZWZsZWN0MihzY2FsZTIocmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzLCAxKSksXG4gICAgICAgICAgZGlyZWN0aW9ucyA9IFsgLi4uc2NhbGVkUmVmbGVjdGVkUmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzLCBtb3VzZVdoZWVsRGVsdGEsIDAgXSxcbiAgICAgICAgICByZWxhdGl2ZU9mZnNldHMgPSByZWxhdGl2ZU9mZnNldHNGcm9tQW5nbGVzQW5kRGlyZWN0aW9ucyhhbmdsZXMsIGRpcmVjdGlvbnMsIDEpO1xuXG4gICAgdGhpcy5vZmZzZXRzID0gYWRkMyh0aGlzLm9mZnNldHMsIHJlbGF0aXZlT2Zmc2V0cyk7XG4gIH1cblxuICBzdGF0aWMgZnJvbUluaXRpYWxPZmZzZXRzTW91c2VTZW5zaXRpdml0eUFuZE1vdXNlV2hlZWxTZW5zaXRpdml0eShpbml0aWFsT2Zmc2V0cywgbW91c2VTZW5zaXRpdml0eSwgbW91c2VXaGVlbFNlbnNpdGl2aXR5KSB7XG4gICAgY29uc3Qgb2Zmc2V0cyA9IGluaXRpYWxPZmZzZXRzLCAvLy9cbiAgICAgICAgICBtb3VzZVdoZWVsRGVsdGFNdWx0aXBsaWVyID0gTU9VU0VfV0hFRUxfREVMVEFfTVVMVElQTElFUiAqIG1vdXNlV2hlZWxTZW5zaXRpdml0eSxcbiAgICAgICAgICByZWxhdGl2ZU1vdXNlQ29vcmRpbmF0ZXNNdWx0aXBsaWVyID0gUkVMQVRJVkVfTU9VU0VfQ09PUkRJTkFURVNfTVVMVElQTElFUiAqIG1vdXNlU2Vuc2l0aXZpdHksXG4gICAgICAgICAgcGFuID0gbmV3IFBhbihvZmZzZXRzLCBtb3VzZVdoZWVsRGVsdGFNdWx0aXBsaWVyLCByZWxhdGl2ZU1vdXNlQ29vcmRpbmF0ZXNNdWx0aXBsaWVyKTtcblxuICAgIHJldHVybiBwYW47XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgQU5HTEVTX01VTFRJUExJRVIgfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5pbXBvcnQgeyBhZGQzLCBzY2FsZTIsIHRyYW5zZm9ybTMgfSBmcm9tIFwiLi4vbWF0aHMvdmVjdG9yXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRpbHQge1xuICBjb25zdHJ1Y3RvcihhbmdsZXMsIGNsb2Nrd2lzZSkge1xuICAgIHRoaXMuYW5nbGVzID0gYW5nbGVzO1xuICAgIHRoaXMuY2xvY2t3aXNlID0gY2xvY2t3aXNlO1xuICB9XG5cbiAgZ2V0QW5nbGVzKCkge1xuICAgIHJldHVybiB0aGlzLmFuZ2xlcztcbiAgfVxuXG4gIGlzQ2xvY2t3aXNlKCkge1xuICAgIHJldHVybiB0aGlzLmNsb2Nrd2lzZTtcbiAgfVxuXG4gIHVwZGF0ZUFuZ2xlcyhyZWxhdGl2ZU1vdXNlQ29vcmRpbmF0ZXMpIHtcbiAgICByZWxhdGl2ZU1vdXNlQ29vcmRpbmF0ZXMgPSBzY2FsZTIocmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzLCBBTkdMRVNfTVVMVElQTElFUik7IC8vL1xuXG4gICAgY29uc3QgbXVsdGlwbGllciA9IHRoaXMuY2xvY2t3aXNlID9cbiAgICAgICAgICAgICAgICAgICAgICAgICsxIDpcbiAgICAgICAgICAgICAgICAgICAgICAgICAgLTEsXG4gICAgICAgICAgbWF0cml4ID0gW1xuXG4gICAgICAgICAgICAgICAgICAgICAgMCwgK211bHRpcGxpZXIsIDAsXG4gICAgICAgICAgICAtbXVsdGlwbGllciwgICAgICAgICAgIDAsIDAsXG4gICAgICAgICAgICAgICAgICAgICAgMCwgICAgICAgICAgIDAsIDBcblxuICAgICAgICAgIF0sXG4gICAgICAgICAgcmVsYXRpdmVBbmdsZXMgPSB0cmFuc2Zvcm0zKFsgLi4ucmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzLCAwIF0sIG1hdHJpeCk7XG5cbiAgICB0aGlzLmFuZ2xlcyA9IGFkZDModGhpcy5hbmdsZXMsIHJlbGF0aXZlQW5nbGVzKTtcbiAgfVxuXG4gIHN0YXRpYyBmcm9tSW5pdGlhbEFuZ2xlcyhpbml0aWFsQW5nbGVzKSB7XG4gICAgY29uc3QgYW5nbGVzID0gWyAuLi5pbml0aWFsQW5nbGVzLCAwIF0sXG4gICAgICAgICAgY2xvY2t3aXNlID0gZmFsc2UsXG4gICAgICAgICAgdGlsdCA9IG5ldyBUaWx0KGFuZ2xlcywgY2xvY2t3aXNlKTtcblxuICAgIHJldHVybiB0aWx0O1xuICB9XG5cbiAgc3RhdGljIGZyb21Jbml0aWFsQW5nbGVzQW5kQ2xvY2t3aXNlKGluaXRpYWxBbmdsZXMsIGNsb2Nrd2lzZSkge1xuICAgIGNvbnN0IGFuZ2xlcyA9IFsgLi4uaW5pdGlhbEFuZ2xlcywgMCBdLFxuICAgICAgICAgIHRpbHQgPSBuZXcgVGlsdChhbmdsZXMsIGNsb2Nrd2lzZSk7XG5cbiAgICByZXR1cm4gdGlsdDtcbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0SlNPTihrZXkpIHtcbiAgbGV0IGpzb24gPSBudWxsO1xuXG4gIGNvbnN0IHZhbHVlID0gZ2V0KGtleSk7XG5cbiAgaWYgKHZhbHVlICE9PSBudWxsKSB7XG4gICAgY29uc3QganNvblN0cmluZyA9IHZhbHVlOyAvLy9cblxuICAgIGpzb24gPSBKU09OLnBhcnNlKGpzb25TdHJpbmcpO1xuICB9XG5cbiAgcmV0dXJuIGpzb247XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRKU09OKGtleSwganNvbikge1xuICBjb25zdCBqc29uU3RyaW5nID0gSlNPTi5zdHJpbmdpZnkoanNvbiksXG4gICAgICAgIHZhbHVlID0ganNvblN0cmluZzsgLy8vXG5cbiAgc2V0KGtleSwgdmFsdWUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVtb3ZlSlNPTihrZXkpIHtcbiAgcmVtb3ZlKGtleSk7XG59XG5cbmZ1bmN0aW9uIGdldChrYXkpIHtcbiAgY29uc3QgdmFsdWUgPSBsb2NhbFN0b3JhZ2UuZ2V0SXRlbShrYXkpIHx8IG51bGw7XG5cbiAgcmV0dXJuIHZhbHVlO1xufVxuXG5mdW5jdGlvbiBzZXQoa2F5LCB2YWx1ZSkge1xuICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShrYXksIHZhbHVlKTtcbn1cblxuZnVuY3Rpb24gcmVtb3ZlKGtleSkge1xuICBsb2NhbFN0b3JhZ2UucmVtb3ZlSXRlbShrZXkpO1xufSIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFBhbiBmcm9tIFwiLi4vLi4vbWlzY2VsbGFuZW91cy9wYW5cIjtcbmltcG9ydCBUaWx0IGZyb20gXCIuLi8uLi9taXNjZWxsYW5lb3VzL3RpbHRcIjtcblxuaW1wb3J0IENhbWVyYSBmcm9tIFwiLi4vY2FtZXJhXCI7XG5cbmltcG9ydCB7IHNjYWxlMiwgc2NhbGUzIH0gZnJvbSBcIi4uLy4uL21hdGhzL3ZlY3RvclwiO1xuaW1wb3J0IHsgZ2V0SlNPTiwgc2V0SlNPTiwgcmVtb3ZlSlNPTiB9IGZyb20gXCIuLi8uLi91dGlsaXRpZXMvbG9jYWxTdG9yYWdlXCI7XG5pbXBvcnQgeyBHQU1JTkdfQ0FNRVJBLCBJTlZFUlRfTVVMVElQTElFUiwgREVHUkVFU19UT19SQURJQU5TX01VTFRJUExJRVIgfSBmcm9tIFwiLi4vLi4vY29uc3RhbnRzXCI7XG5pbXBvcnQgeyBERUZBVUxUX1BFUlNJU1QsXG4gICAgICAgICBERUZBVUxUX0lOSVRJQUxfQU5HTEVTLFxuICAgICAgICAgREVGQVVMVF9JTklUSUFMX1BPU0lUSU9OLFxuICAgICAgICAgREVGQVVMVF9NT1VTRV9TRU5TSVRJVklUWSxcbiAgICAgICAgIERFRkFVTFRfTU9VU0VfV0hFRUxfU0VOU0lUSVZJVFkgfSBmcm9tIFwiLi4vLi4vZGVmYXVsdHNcIjtcbmltcG9ydCB7IG9mZnNldHNNYXRyaXhGcm9tT2Zmc2V0cyxcbiAgICAgICAgIHJvdGF0aW9uc01hdHJpeEZyb21BbmdsZXMsXG4gICAgICAgICBwb3NpdGlvbk1hdHJpeEZyb21Ob3RoaW5nLFxuICAgICAgICAgbm9ybWFsc01hdHJpeEZyb21Sb3RhdGlvbnNNYXRyaXgsXG4gICAgICAgICBwcm9qZWN0aW9uTWF0cml4RnJvbUNhbWVyYUFuZENhbnZhcyB9IGZyb20gXCIuLi8uLi91dGlsaXRpZXMvbWF0cml4XCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIEdhbWluZ0NhbWVyYSBleHRlbmRzIENhbWVyYSB7XG4gIGNvbnN0cnVjdG9yKHpGYXIsIHpOZWFyLCBmaWVsZE9mVmlldywgcGFuLCB0aWx0LCBwZXJzaXN0KSB7XG4gICAgc3VwZXIoekZhciwgek5lYXIsIGZpZWxkT2ZWaWV3KTtcblxuICAgIHRoaXMucGFuID0gcGFuO1xuICAgIHRoaXMudGlsdCA9IHRpbHQ7XG4gICAgdGhpcy5wZXJzaXN0ID0gcGVyc2lzdDtcbiAgfVxuXG4gIGdldFBhbigpIHtcbiAgICByZXR1cm4gdGhpcy5wYW47XG4gIH1cblxuICBnZXRUaWx0KCkge1xuICAgIHJldHVybiB0aGlzLnRpbHQ7XG4gIH1cblxuICBkb2VzUGVyc2lzdCgpIHtcbiAgICByZXR1cm4gdGhpcy5wZXJzaXN0O1xuICB9XG5cbiAgcmVzZXQoKSB7XG4gICAgY29uc3Qga2V5ID0gR0FNSU5HX0NBTUVSQTsgIC8vL1xuXG4gICAgcmVtb3ZlSlNPTihrZXkpO1xuXG4gICAgdGhpcy5wYW4gPSBwYW5Gcm9tUHJvcGVydGllcyh0aGlzLnByb3BlcnRpZXMpO1xuICAgIHRoaXMudGlsdCA9IHRpbHRGcm9tUHJvcGVydGllcyh0aGlzLnByb3BlcnRpZXMpO1xuICB9XG5cbiAgdXBkYXRlKHJlbGF0aXZlTW91c2VDb29yZGluYXRlcywgbW91c2VXaGVlbERlbHRhLCBzaGlmdEtleURvd24sIGNhbnZhcywgcmVuZGVyKSB7XG4gICAgY29uc3QgbW91c2VXaGVlbE1vdmVkID0gKG1vdXNlV2hlZWxEZWx0YSAhPT0gMCk7XG5cbiAgICBpZiAoZmFsc2UpIHtcbiAgICAgIC8vL1xuICAgIH0gZWxzZSBpZiAoc2hpZnRLZXlEb3duIHx8IG1vdXNlV2hlZWxNb3ZlZCkge1xuICAgICAgY29uc3QgYW5nbGVzID0gdGhpcy50aWx0LmdldEFuZ2xlcygpO1xuXG4gICAgICB0aGlzLnBhbi51cGRhdGVPZmZzZXRzKHJlbGF0aXZlTW91c2VDb29yZGluYXRlcywgbW91c2VXaGVlbERlbHRhLCBhbmdsZXMpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRpbHQudXBkYXRlQW5nbGVzKHJlbGF0aXZlTW91c2VDb29yZGluYXRlcyk7XG4gICAgfVxuXG4gICAgY29uc3QgY2FtZXJhID0gdGhpcywgIC8vL1xuICAgICAgICAgIGFuZ2xlcyA9IHRoaXMudGlsdC5nZXRBbmdsZXMoKSxcbiAgICAgICAgICBwZXJzaXN0ID0gdGhpcy5kb2VzUGVyc2lzdCgpLFxuICAgICAgICAgIG9mZnNldHMgPSB0aGlzLnBhbi5nZXRPZmZzZXRzKCk7XG5cbiAgICBpZiAocGVyc2lzdCkge1xuICAgICAgY29uc3Qga2V5ID0gR0FNSU5HX0NBTUVSQSwgIC8vL1xuICAgICAgICAgICAgYW5nbGVzID0gdGhpcy50aWx0LmdldEFuZ2xlcygpLFxuICAgICAgICAgICAganNvbiA9IHtcbiAgICAgICAgICAgICAgYW5nbGVzLFxuICAgICAgICAgICAgICBvZmZzZXRzXG4gICAgICAgICAgICB9O1xuXG4gICAgICBzZXRKU09OKGtleSwganNvbik7XG4gICAgfVxuXG4gICAgY29uc3Qgb2Zmc2V0c01hdHJpeCA9IG9mZnNldHNNYXRyaXhGcm9tT2Zmc2V0cyhvZmZzZXRzKSxcbiAgICAgICAgICBwb3NpdGlvbk1hdHJpeCA9IHBvc2l0aW9uTWF0cml4RnJvbU5vdGhpbmcoKSxcbiAgICAgICAgICByb3RhdGlvbnNNYXRyaXggPSByb3RhdGlvbnNNYXRyaXhGcm9tQW5nbGVzKGFuZ2xlcyksXG4gICAgICAgICAgcHJvamVjdGlvbk1hdHJpeCA9IHByb2plY3Rpb25NYXRyaXhGcm9tQ2FtZXJhQW5kQ2FudmFzKGNhbWVyYSwgY2FudmFzKSxcbiAgICAgICAgICBub3JtYWxzTWF0cml4ID0gbm9ybWFsc01hdHJpeEZyb21Sb3RhdGlvbnNNYXRyaXgocm90YXRpb25zTWF0cml4KTtcblxuICAgIHJlbmRlcihvZmZzZXRzTWF0cml4LCBub3JtYWxzTWF0cml4LCBwb3NpdGlvbk1hdHJpeCwgcm90YXRpb25zTWF0cml4LCBwcm9qZWN0aW9uTWF0cml4KTtcbiAgfVxuXG4gIHN0YXRpYyBmcm9tUHJvcGVydGllcyhwcm9wZXJ0aWVzKSB7XG4gICAgY29uc3QgeyBwZXJzaXN0ID0gREVGQVVMVF9QRVJTSVNUIH0gPSBwcm9wZXJ0aWVzLFxuICAgICAgICAgIHBhbiA9IHBhbkZyb21Qcm9wZXJ0aWVzKHByb3BlcnRpZXMpLFxuICAgICAgICAgIHRpbHQgPSB0aWx0RnJvbVByb3BlcnRpZXMocHJvcGVydGllcyksXG4gICAgICAgICAgZ2FtaW5nQ2FtZXJhID0gQ2FtZXJhLmZyb21Qcm9wZXJ0aWVzKEdhbWluZ0NhbWVyYSwgcHJvcGVydGllcywgcGFuLCB0aWx0LCBwZXJzaXN0KTtcblxuICAgIHJldHVybiBnYW1pbmdDYW1lcmE7XG4gIH1cbn1cblxuZnVuY3Rpb24gcGFuRnJvbVByb3BlcnRpZXMocHJvcGVydGllcykge1xuICBjb25zdCB7IHBlcnNpc3QgPSBERUZBVUxUX1BFUlNJU1QsXG4gICAgICAgICAgbW91c2VTZW5zaXRpdml0eSA9IERFRkFVTFRfTU9VU0VfU0VOU0lUSVZJVFksXG4gICAgICAgICAgbW91c2VXaGVlbFNlbnNpdGl2aXR5ID0gREVGQVVMVF9NT1VTRV9XSEVFTF9TRU5TSVRJVklUWSB9ID0gcHJvcGVydGllcztcblxuICBsZXQgIHsgaW5pdGlhbFBvc2l0aW9uID0gREVGQVVMVF9JTklUSUFMX1BPU0lUSU9OIH0gPSBwcm9wZXJ0aWVzO1xuXG4gIGxldCBpbml0aWFsT2Zmc2V0cyA9IHNjYWxlMyhpbml0aWFsUG9zaXRpb24sIElOVkVSVF9NVUxUSVBMSUVSKTtcblxuICBpZiAocGVyc2lzdCkge1xuICAgIGNvbnN0IGtleSA9IEdBTUlOR19DQU1FUkEsICAvLy9cbiAgICAgICAgICBqc29uID0gZ2V0SlNPTihrZXkpO1xuXG4gICAgaWYgKGpzb24gIT09IG51bGwpIHtcbiAgICAgIGNvbnN0IHsgb2Zmc2V0cyB9ID0ganNvbjtcblxuICAgICAgaW5pdGlhbE9mZnNldHMgPSBvZmZzZXRzOyAvLy9cbiAgICB9XG4gIH1cblxuICBjb25zdCBwYW4gPSBQYW4uZnJvbUluaXRpYWxPZmZzZXRzTW91c2VTZW5zaXRpdml0eUFuZE1vdXNlV2hlZWxTZW5zaXRpdml0eShpbml0aWFsT2Zmc2V0cywgbW91c2VTZW5zaXRpdml0eSwgbW91c2VXaGVlbFNlbnNpdGl2aXR5KTtcblxuICByZXR1cm4gcGFuO1xufVxuXG5mdW5jdGlvbiB0aWx0RnJvbVByb3BlcnRpZXMocHJvcGVydGllcykge1xuICBjb25zdCB7IHBlcnNpc3QgPSBERUZBVUxUX1BFUlNJU1QgfSA9IHByb3BlcnRpZXM7XG5cbiAgbGV0ICB7IGluaXRpYWxBbmdsZXMgPSBERUZBVUxUX0lOSVRJQUxfQU5HTEVTIH0gPSBwcm9wZXJ0aWVzO1xuXG4gIGluaXRpYWxBbmdsZXMgPSBzY2FsZTIoaW5pdGlhbEFuZ2xlcywgREVHUkVFU19UT19SQURJQU5TX01VTFRJUExJRVIpOyAvLy9cblxuICBpZiAocGVyc2lzdCkge1xuICAgIGNvbnN0IGtleSA9IEdBTUlOR19DQU1FUkEsICAvLy9cbiAgICAgICAgICBqc29uID0gZ2V0SlNPTihrZXkpO1xuXG4gICAgaWYgKGpzb24gIT09IG51bGwpIHtcbiAgICAgIGNvbnN0IHsgYW5nbGVzIH0gPSBqc29uO1xuXG4gICAgICBpbml0aWFsQW5nbGVzID0gYW5nbGVzOyAvLy9cbiAgICB9XG4gIH1cblxuICBjb25zdCBjbG9ja3dpc2UgPSB0cnVlLFxuICAgICAgICB0aWx0ID0gVGlsdC5mcm9tSW5pdGlhbEFuZ2xlc0FuZENsb2Nrd2lzZShpbml0aWFsQW5nbGVzLCBjbG9ja3dpc2UpO1xuXG4gIHJldHVybiB0aWx0O1xufSIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgTUlOSU1VTV9ESVNUQU5DRSwgTU9VU0VfV0hFRUxfREVMVEFfTVVMVElQTElFUiB9IGZyb20gXCIuLi9jb25zdGFudHNcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgWm9vbSB7XG4gIGNvbnN0cnVjdG9yKGRpc3RhbmNlLCBtaW5pbXVtRGlzdGFuY2UsIG1vdXNlV2hlZWxEZWx0YU11bHRpcGxpZXIpIHtcbiAgICB0aGlzLmRpc3RhbmNlID0gZGlzdGFuY2U7XG4gICAgdGhpcy5taW5pbXVtRGlzdGFuY2UgPSBtaW5pbXVtRGlzdGFuY2U7XG4gICAgdGhpcy5tb3VzZVdoZWVsRGVsdGFNdWx0aXBsaWVyID0gbW91c2VXaGVlbERlbHRhTXVsdGlwbGllcjtcbiAgfVxuXG4gIGdldERpc3RhbmNlKCkge1xuICAgIHJldHVybiB0aGlzLmRpc3RhbmNlO1xuICB9XG5cbiAgZ2V0TWluaW11bURpc3RhbmNlKCkge1xuICAgIHJldHVybiB0aGlzLm1pbmltdW1EaXN0YW5jZTtcbiAgfVxuXG4gIGdldERlbHRhTXVsdGlwbGllcigpIHtcbiAgICByZXR1cm4gdGhpcy5tb3VzZVdoZWVsRGVsdGFNdWx0aXBsaWVyO1xuICB9XG5cbiAgdXBkYXRlRGlzdGFuY2UobW91c2VXaGVlbERlbHRhKSB7XG4gICAgbW91c2VXaGVlbERlbHRhID0gbW91c2VXaGVlbERlbHRhICogdGhpcy5tb3VzZVdoZWVsRGVsdGFNdWx0aXBsaWVyOyAvLy9cblxuICAgIHRoaXMuZGlzdGFuY2UgPSB0aGlzLmRpc3RhbmNlIC0gbW91c2VXaGVlbERlbHRhO1xuXG4gICAgdGhpcy5kaXN0YW5jZSA9IE1hdGgubWF4KHRoaXMubWluaW11bURpc3RhbmNlLCB0aGlzLmRpc3RhbmNlKTtcbiAgfVxuXG4gIHN0YXRpYyBmcm9tSW5pdGlhbERpc3RhbmNlQW5kTW91c2VXaGVlbFNlbnNpdGl2aXR5KGluaXRpYWxEaXN0YW5jZSwgbW91c2VXaGVlbFNlbnNpdGl2aXR5KSB7XG4gICAgY29uc3QgZGlzdGFuY2UgPSBpbml0aWFsRGlzdGFuY2UsIC8vL1xuICAgICAgICAgIG1pbmltdW1EaXN0YW5jZSA9IE1JTklNVU1fRElTVEFOQ0UsXG4gICAgICAgICAgbW91c2VXaGVlbERlbHRhTXVsdGlwbGllciA9IE1PVVNFX1dIRUVMX0RFTFRBX01VTFRJUExJRVIgKiBtb3VzZVdoZWVsU2Vuc2l0aXZpdHksXG4gICAgICAgICAgem9vbSA9IG5ldyBab29tKGRpc3RhbmNlLCBtaW5pbXVtRGlzdGFuY2UsIG1vdXNlV2hlZWxEZWx0YU11bHRpcGxpZXIpO1xuXG4gICAgcmV0dXJuIHpvb207XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFBhbiBmcm9tIFwiLi4vLi4vbWlzY2VsbGFuZW91cy9wYW5cIjtcbmltcG9ydCBUaWx0IGZyb20gXCIuLi8uLi9taXNjZWxsYW5lb3VzL3RpbHRcIjtcbmltcG9ydCBab29tIGZyb20gXCIuLi8uLi9taXNjZWxsYW5lb3VzL3pvb21cIjtcbmltcG9ydCBDYW1lcmEgZnJvbSBcIi4uL2NhbWVyYVwiO1xuXG5pbXBvcnQgeyBzY2FsZTIgfSBmcm9tIFwiLi4vLi4vbWF0aHMvdmVjdG9yXCI7XG5pbXBvcnQgeyBnZXRKU09OLCBzZXRKU09OLCByZW1vdmVKU09OIH0gZnJvbSBcIi4uLy4uL3V0aWxpdGllcy9sb2NhbFN0b3JhZ2VcIjtcbmltcG9ydCB7IERFU0lHTl9DQU1FUkEsIERFR1JFRVNfVE9fUkFESUFOU19NVUxUSVBMSUVSIH0gZnJvbSBcIi4uLy4uL2NvbnN0YW50c1wiO1xuaW1wb3J0IHsgREVGQVVMVF9QRVJTSVNULFxuICAgICAgICAgREVGQVVMVF9JTklUSUFMX0FOR0xFUyxcbiAgICAgICAgIERFRkFVTFRfSU5JVElBTF9PRkZTRVRTLFxuICAgICAgICAgREVGQVVMVF9JTklUSUFMX0RJU1RBTkNFLFxuICAgICAgICAgREVGQVVMVF9NT1VTRV9TRU5TSVRJVklUWSxcbiAgICAgICAgIERFRkFVTFRfTU9VU0VfV0hFRUxfU0VOU0lUSVZJVFkgfSBmcm9tIFwiLi4vLi4vZGVmYXVsdHNcIjtcbmltcG9ydCB7IG9mZnNldHNNYXRyaXhGcm9tT2Zmc2V0cyxcbiAgICAgICAgIHJvdGF0aW9uc01hdHJpeEZyb21BbmdsZXMsXG4gICAgICAgICBwb3NpdGlvbk1hdHJpeEZyb21EaXN0YW5jZSxcbiAgICAgICAgIG5vcm1hbHNNYXRyaXhGcm9tUm90YXRpb25zTWF0cml4LFxuICAgICAgICAgcHJvamVjdGlvbk1hdHJpeEZyb21DYW1lcmFBbmRDYW52YXMgfSBmcm9tIFwiLi4vLi4vdXRpbGl0aWVzL21hdHJpeFwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBEZXNpZ25DYW1lcmEgZXh0ZW5kcyBDYW1lcmEge1xuICBjb25zdHJ1Y3Rvcih6RmFyLCB6TmVhciwgZmllbGRPZlZpZXcsIHBhbiwgdGlsdCwgem9vbSwgcGVyc2lzdCkge1xuICAgIHN1cGVyKHpGYXIsIHpOZWFyLCBmaWVsZE9mVmlldyk7XG5cbiAgICB0aGlzLnBhbiA9IHBhbjtcbiAgICB0aGlzLnRpbHQgPSB0aWx0O1xuICAgIHRoaXMuem9vbSA9IHpvb207XG4gICAgdGhpcy5wZXJzaXN0ID0gcGVyc2lzdDtcbiAgfVxuXG4gIGdldFBhbigpIHtcbiAgICByZXR1cm4gdGhpcy5wYW47XG4gIH1cblxuICBnZXRUaWx0KCkge1xuICAgIHJldHVybiB0aGlzLnRpbHQ7XG4gIH1cblxuICBnZXRab29tKCkge1xuICAgIHJldHVybiB0aGlzLnpvb207XG4gIH1cblxuICBkb2VzUGVyc2lzdCgpIHtcbiAgICByZXR1cm4gdGhpcy5wZXJzaXN0O1xuICB9XG5cbiAgcmVzZXQoKSB7XG4gICAgY29uc3Qga2V5ID0gREVTSUdOX0NBTUVSQTsgIC8vL1xuXG4gICAgcmVtb3ZlSlNPTihrZXkpO1xuXG4gICAgdGhpcy5wYW4gPSBwYW5Gcm9tUHJvcGVydGllcyh0aGlzLnByb3BlcnRpZXMpO1xuICAgIHRoaXMudGlsdCA9IHRpbHRGcm9tUHJvcGVydGllcyh0aGlzLnByb3BlcnRpZXMpO1xuICAgIHRoaXMuem9vbSA9IHpvb21Gcm9tUHJvcGVydGllcyh0aGlzLnByb3BlcnRpZXMpO1xuICB9XG5cbiAgdXBkYXRlKHJlbGF0aXZlTW91c2VDb29yZGluYXRlcywgbW91c2VXaGVlbERlbHRhLCBzaGlmdEtleURvd24sIGNhbnZhcywgcmVuZGVyKSB7XG4gICAgY29uc3QgbW91c2VXaGVlbE1vdmVkID0gKG1vdXNlV2hlZWxEZWx0YSAhPT0gMCk7XG5cbiAgICBpZiAoZmFsc2UpIHtcbiAgICAgIC8vL1xuICAgIH0gZWxzZSBpZiAoc2hpZnRLZXlEb3duKSB7XG4gICAgICBjb25zdCBhbmdsZXMgPSB0aGlzLnRpbHQuZ2V0QW5nbGVzKCk7XG5cbiAgICAgIHRoaXMucGFuLnVwZGF0ZU9mZnNldHMocmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzLCBtb3VzZVdoZWVsRGVsdGEsIGFuZ2xlcyk7XG4gICAgfSBlbHNlIGlmIChtb3VzZVdoZWVsTW92ZWQpIHtcbiAgICAgIHRoaXMuem9vbS51cGRhdGVEaXN0YW5jZShtb3VzZVdoZWVsRGVsdGEpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRpbHQudXBkYXRlQW5nbGVzKHJlbGF0aXZlTW91c2VDb29yZGluYXRlcyk7XG4gICAgfVxuXG4gICAgY29uc3QgY2FtZXJhID0gdGhpcywgIC8vL1xuICAgICAgICAgIGFuZ2xlcyA9IHRoaXMudGlsdC5nZXRBbmdsZXMoKSxcbiAgICAgICAgICBwZXJzaXN0ID0gdGhpcy5kb2VzUGVyc2lzdCgpLFxuICAgICAgICAgIG9mZnNldHMgPSB0aGlzLnBhbi5nZXRPZmZzZXRzKCksXG4gICAgICAgICAgZGlzdGFuY2UgPSB0aGlzLnpvb20uZ2V0RGlzdGFuY2UoKTtcblxuICAgIGlmIChwZXJzaXN0KSB7XG4gICAgICBjb25zdCBrZXkgPSBERVNJR05fQ0FNRVJBLFxuICAgICAgICAgICAganNvbiA9IHtcbiAgICAgICAgICAgICAgYW5nbGVzLFxuICAgICAgICAgICAgICBvZmZzZXRzLFxuICAgICAgICAgICAgICBkaXN0YW5jZVxuICAgICAgICAgICAgfTtcblxuICAgICAgc2V0SlNPTihrZXksIGpzb24pO1xuICAgIH1cblxuICAgIGNvbnN0IG9mZnNldHNNYXRyaXggPSBvZmZzZXRzTWF0cml4RnJvbU9mZnNldHMob2Zmc2V0cyksXG4gICAgICAgICAgcG9zaXRpb25NYXRyaXggPSBwb3NpdGlvbk1hdHJpeEZyb21EaXN0YW5jZShkaXN0YW5jZSksXG4gICAgICAgICAgcm90YXRpb25zTWF0cml4ID0gcm90YXRpb25zTWF0cml4RnJvbUFuZ2xlcyhhbmdsZXMpLFxuICAgICAgICAgIHByb2plY3Rpb25NYXRyaXggPSBwcm9qZWN0aW9uTWF0cml4RnJvbUNhbWVyYUFuZENhbnZhcyhjYW1lcmEsIGNhbnZhcyksXG4gICAgICAgICAgbm9ybWFsc01hdHJpeCA9IG5vcm1hbHNNYXRyaXhGcm9tUm90YXRpb25zTWF0cml4KHJvdGF0aW9uc01hdHJpeCk7XG5cbiAgICByZW5kZXIob2Zmc2V0c01hdHJpeCwgbm9ybWFsc01hdHJpeCwgcG9zaXRpb25NYXRyaXgsIHJvdGF0aW9uc01hdHJpeCwgcHJvamVjdGlvbk1hdHJpeCk7XG4gIH1cblxuICBzdGF0aWMgZnJvbVByb3BlcnRpZXMocHJvcGVydGllcykge1xuICAgIGNvbnN0IHsgcGVyc2lzdCA9IERFRkFVTFRfUEVSU0lTVCB9ID0gcHJvcGVydGllcyxcbiAgICAgICAgICBwYW4gPSBwYW5Gcm9tUHJvcGVydGllcyhwcm9wZXJ0aWVzKSxcbiAgICAgICAgICB0aWx0ID0gdGlsdEZyb21Qcm9wZXJ0aWVzKHByb3BlcnRpZXMpLFxuICAgICAgICAgIHpvb20gPSB6b29tRnJvbVByb3BlcnRpZXMocHJvcGVydGllcyksXG4gICAgICAgICAgZGVzaWduQ2FtZXJhID0gQ2FtZXJhLmZyb21Qcm9wZXJ0aWVzKERlc2lnbkNhbWVyYSwgcHJvcGVydGllcywgcGFuLCB0aWx0LCB6b29tLCBwZXJzaXN0KTtcblxuICAgIHJldHVybiBkZXNpZ25DYW1lcmE7XG4gIH1cbn1cblxuZnVuY3Rpb24gcGFuRnJvbVByb3BlcnRpZXMocHJvcGVydGllcykge1xuICBjb25zdCB7IHBlcnNpc3QgPSBERUZBVUxUX1BFUlNJU1QsXG4gICAgICAgICAgbW91c2VTZW5zaXRpdml0eSA9IERFRkFVTFRfTU9VU0VfU0VOU0lUSVZJVFksXG4gICAgICAgICAgbW91c2VXaGVlbFNlbnNpdGl2aXR5ID0gREVGQVVMVF9NT1VTRV9XSEVFTF9TRU5TSVRJVklUWSB9ID0gcHJvcGVydGllcztcblxuICBsZXQgeyBpbml0aWFsT2Zmc2V0cyA9IERFRkFVTFRfSU5JVElBTF9PRkZTRVRTIH0gPSBwcm9wZXJ0aWVzO1xuXG4gIGlmIChwZXJzaXN0KSB7XG4gICAgY29uc3Qga2V5ID0gREVTSUdOX0NBTUVSQSwgIC8vL1xuICAgICAgICAgIGpzb24gPSBnZXRKU09OKGtleSk7XG5cbiAgICBpZiAoanNvbiAhPT0gbnVsbCkge1xuICAgICAgY29uc3QgeyBvZmZzZXRzIH0gPSBqc29uO1xuXG4gICAgICBpbml0aWFsT2Zmc2V0cyA9IG9mZnNldHM7IC8vL1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHBhbiA9IFBhbi5mcm9tSW5pdGlhbE9mZnNldHNNb3VzZVNlbnNpdGl2aXR5QW5kTW91c2VXaGVlbFNlbnNpdGl2aXR5KGluaXRpYWxPZmZzZXRzLCBtb3VzZVNlbnNpdGl2aXR5LCBtb3VzZVdoZWVsU2Vuc2l0aXZpdHkpO1xuXG4gIHJldHVybiBwYW47XG59XG5cbmZ1bmN0aW9uIHRpbHRGcm9tUHJvcGVydGllcyhwcm9wZXJ0aWVzKSB7XG4gIGNvbnN0IHsgcGVyc2lzdCA9IERFRkFVTFRfUEVSU0lTVCB9ID0gcHJvcGVydGllcztcblxuICBsZXQgeyBpbml0aWFsQW5nbGVzID0gREVGQVVMVF9JTklUSUFMX0FOR0xFUyB9ID0gcHJvcGVydGllcztcblxuICBpbml0aWFsQW5nbGVzID0gc2NhbGUyKGluaXRpYWxBbmdsZXMsIERFR1JFRVNfVE9fUkFESUFOU19NVUxUSVBMSUVSKTsgLy8vXG5cbiAgaWYgKHBlcnNpc3QpIHtcbiAgICBjb25zdCBrZXkgPSBERVNJR05fQ0FNRVJBLCAgLy8vXG4gICAgICAgICAganNvbiA9IGdldEpTT04oa2V5KTtcblxuICAgIGlmIChqc29uICE9PSBudWxsKSB7XG4gICAgICBjb25zdCB7IGFuZ2xlcyB9ID0ganNvbjtcblxuICAgICAgaW5pdGlhbEFuZ2xlcyA9IGFuZ2xlczsgLy8vXG4gICAgfVxuICB9XG5cbiAgY29uc3QgdGlsdCA9IFRpbHQuZnJvbUluaXRpYWxBbmdsZXMoaW5pdGlhbEFuZ2xlcyk7XG5cbiAgcmV0dXJuIHRpbHQ7XG59XG5cbmZ1bmN0aW9uIHpvb21Gcm9tUHJvcGVydGllcyhwcm9wZXJ0aWVzKSB7XG4gIGNvbnN0IHsgcGVyc2lzdCA9IERFRkFVTFRfUEVSU0lTVCwgbW91c2VXaGVlbFNlbnNpdGl2aXR5ID0gREVGQVVMVF9NT1VTRV9XSEVFTF9TRU5TSVRJVklUWSB9ID0gcHJvcGVydGllcztcblxuICBsZXQgeyBpbml0aWFsRGlzdGFuY2UgPSBERUZBVUxUX0lOSVRJQUxfRElTVEFOQ0UgfSA9IHByb3BlcnRpZXM7XG5cbiAgaWYgKHBlcnNpc3QpIHtcbiAgICBjb25zdCBrZXkgPSBERVNJR05fQ0FNRVJBLCAgLy8vXG4gICAgICAgICAganNvbiA9IGdldEpTT04oa2V5KTtcblxuICAgIGlmIChqc29uICE9PSBudWxsKSB7XG4gICAgICBjb25zdCB7IGRpc3RhbmNlIH0gPSBqc29uO1xuXG4gICAgICBpbml0aWFsRGlzdGFuY2UgPSBkaXN0YW5jZTsgLy8vXG4gICAgfVxuICB9XG5cbiAgY29uc3Qgem9vbSA9IFpvb20uZnJvbUluaXRpYWxEaXN0YW5jZUFuZE1vdXNlV2hlZWxTZW5zaXRpdml0eShpbml0aWFsRGlzdGFuY2UsIG1vdXNlV2hlZWxTZW5zaXRpdml0eSk7XG5cbiAgcmV0dXJuIHpvb207XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IGFzeW5jaHJvbm91c1V0aWxpdGllcyB9IGZyb20gXCJuZWNlc3NhcnlcIjtcblxuaW1wb3J0IHsgQU5PTllNT1VTIH0gZnJvbSBcIi4uL2NvbnN0YW50c1wiO1xuXG5jb25zdCB7IGZvckVhY2ggfSA9IGFzeW5jaHJvbm91c1V0aWxpdGllcztcblxuZXhwb3J0IGZ1bmN0aW9uIHByZWxvYWRJbWFnZXMoaG9zdCwgaW1hZ2VOYW1lcywgaW1hZ2VEaXJlY3RvcnlVUkksIGNhbGxiYWNrKSB7XG4gIGNvbnN0IGltYWdlcyA9IFtdLFxuICAgICAgICBjb250ZXh0ID0ge1xuICAgICAgICAgIGltYWdlc1xuICAgICAgICB9O1xuXG4gIGZvckVhY2goaW1hZ2VOYW1lcywgKGltYWdlTmFtZSwgbmV4dCwgZG9uZSwgY29udGV4dCkgPT4ge1xuICAgIGNvbnN0IHNyYyA9IGAke2hvc3R9JHtpbWFnZURpcmVjdG9yeVVSSX0vJHtpbWFnZU5hbWV9YCxcbiAgICAgICAgICBpbWFnZSA9IG5ldyBJbWFnZSgpLFxuICAgICAgICAgIGNyb3NzT3JpZ2luID0gQU5PTllNT1VTO1xuXG4gIE9iamVjdC5hc3NpZ24oaW1hZ2UsIHtcbiAgICAgIHNyYyxcbiAgICAgIG9ubG9hZCxcbiAgICAgIGNyb3NzT3JpZ2luXG4gICAgfSk7XG5cbiAgICBmdW5jdGlvbiBvbmxvYWQoKSB7XG4gICAgICBpbWFnZXMucHVzaChpbWFnZSk7XG5cbiAgICAgIG5leHQoKTtcbiAgICB9XG4gIH0sIGRvbmUsIGNvbnRleHQpO1xuXG4gIGZ1bmN0aW9uIGRvbmUoKSB7XG4gICAgY29uc3QgeyBpbWFnZXMgfSA9IGNvbnRleHQ7XG5cbiAgICBjYWxsYmFjayhpbWFnZXMsIGltYWdlTmFtZXMpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwcmVsb2FkSW1hZ2VNYXAoaG9zdCwgaW1hZ2VNYXBVUkksIGltYWdlTWFwSlNPTiwgY2FsbGJhY2spIHtcbiAgY29uc3Qgc3JjID0gYCR7aG9zdH0ke2ltYWdlTWFwVVJJfWAsXG4gICAgICAgIGltYWdlTWFwID0gbmV3IEltYWdlKCksXHQvLy9cbiAgICAgICAgY3Jvc3NPcmlnaW4gPSBBTk9OWU1PVVM7ICAvLy9cblxuICBPYmplY3QuYXNzaWduKGltYWdlTWFwLCB7XG4gICAgc3JjLFxuICAgIG9ubG9hZCxcbiAgICBjcm9zc09yaWdpblxuICB9KTtcblxuICBmdW5jdGlvbiBvbmxvYWQoZXZlbnQpIHtcbiAgICBjYWxsYmFjayhpbWFnZU1hcCwgaW1hZ2VNYXBKU09OKTtcbiAgfVxufVxuXG5leHBvcnQgZGVmYXVsdCB7XG4gIHByZWxvYWRJbWFnZXMsXG4gIHByZWxvYWRJbWFnZU1hcFxufTtcbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgZmlyc3QsIHNlY29uZCwgdGhpcmQgfSBmcm9tIFwiLi4vdXRpbGl0aWVzL2FycmF5XCI7XG5pbXBvcnQgeyBub3JtYWxpc2UzLCBzdWJ0cmFjdDMsIGNyb3NzMyB9IGZyb20gXCIuLi9tYXRocy92ZWN0b3JcIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgTm9ybWFsIHtcbiAgY29uc3RydWN0b3IoZXh0ZW50KSB7XG4gICAgdGhpcy5leHRlbnQgPSBleHRlbnQ7XG4gIH1cblxuICBnZXRFeHRlbnQoKSB7XG4gICAgcmV0dXJuIHRoaXMuZXh0ZW50O1xuICB9XG5cbiAgY2xvbmUoKSB7XG4gICAgY29uc3QgZXh0ZW50ID0gY2xvbmVFeHRlbnQodGhpcy5leHRlbnQpLFxuICAgICAgICAgIG5vcm1hbCA9IG5ldyBOb3JtYWwoZXh0ZW50KTtcblxuICAgIHJldHVybiBub3JtYWw7XG4gIH1cblxuICBzdGF0aWMgZnJvbVZlcnRpY2VzKHZlcnRpY2VzKSB7XG4gICAgY29uc3QgZmlyc3RWZXJ0ZXggPSBmaXJzdCh2ZXJ0aWNlcyksXG4gICAgICAgICAgc2Vjb25kVmVydGV4ID0gc2Vjb25kKHZlcnRpY2VzKSxcbiAgICAgICAgICB0aGlyZFZlcnRleCA9IHRoaXJkKHZlcnRpY2VzKSxcbiAgICAgICAgICBmaXJzdFBvc2l0aW9uID0gZmlyc3RWZXJ0ZXguZ2V0UG9zaXRpb24oKSxcbiAgICAgICAgICBzZWNvbmRQb3NpdGlvbiA9IHNlY29uZFZlcnRleC5nZXRQb3NpdGlvbigpLFxuICAgICAgICAgIHRoaXJkUG9zaXRpb24gPSB0aGlyZFZlcnRleC5nZXRQb3NpdGlvbigpLFxuICAgICAgICAgIGZpcnN0RXh0ZW50ID0gc3VidHJhY3QzKHNlY29uZFBvc2l0aW9uLCBmaXJzdFBvc2l0aW9uKSxcbiAgICAgICAgICBzZWNvbmRFeHRlbnQgPSBzdWJ0cmFjdDModGhpcmRQb3NpdGlvbiwgZmlyc3RQb3NpdGlvbiksXG4gICAgICAgICAgZXh0ZW50ID0gbm9ybWFsaXNlMyhjcm9zczMoZmlyc3RFeHRlbnQsIHNlY29uZEV4dGVudCkpLFxuICAgICAgICAgIG5vcm1hbCA9IG5ldyBOb3JtYWwoZXh0ZW50KTtcblxuICAgIHJldHVybiBub3JtYWw7XG4gIH1cbn1cblxuZnVuY3Rpb24gY2xvbmVFeHRlbnQoZXh0ZW50KSB7IHJldHVybiBleHRlbnQuc2xpY2UoKTsgfVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyByb3RhdGVQb3NpdGlvbiB9IGZyb20gXCIuLi91dGlsaXRpZXMvcm90YXRpb25cIjtcblxuZXhwb3J0IGRlZmF1bHQgY2xhc3MgVmVydGV4IHtcbiAgY29uc3RydWN0b3IocG9zaXRpb24pIHtcbiAgICB0aGlzLnBvc2l0aW9uID0gcG9zaXRpb247XG4gIH1cblxuICBnZXRQb3NpdGlvbigpIHtcbiAgICByZXR1cm4gdGhpcy5wb3NpdGlvbjtcbiAgfVxuXG4gIHJvdGF0ZShyb3RhdGlvblF1YXRlcm5pb24pIHtcbiAgICB0aGlzLnBvc2l0aW9uID0gcm90YXRlUG9zaXRpb24odGhpcy5wb3NpdGlvbiwgcm90YXRpb25RdWF0ZXJuaW9uKTtcbiAgfVxuXG4gIGFwcGx5VHJhbnNmb3JtKHRyYW5zZm9ybSkge1xuICAgIHRoaXMucG9zaXRpb24gPSB0cmFuc2Zvcm0odGhpcy5wb3NpdGlvbik7XG4gIH1cblxuICBjbG9uZSgpIHtcbiAgICBjb25zdCBwb3NpdGlvbiA9IHRoaXMucG9zaXRpb24uc2xpY2UoKSwgLy8vXG4gICAgICAgICAgdmVydGV4ID0gbmV3IFZlcnRleChwb3NpdGlvbik7XG5cbiAgICByZXR1cm4gdmVydGV4O1xuICB9XG5cbiAgc3RhdGljIGZyb21Qb3NpdGlvbihwb3NpdGlvbikge1xuICAgIGNvbnN0IHZlcnRleCA9IG5ldyBWZXJ0ZXgocG9zaXRpb24pO1xuICAgIFxuICAgIHJldHVybiB2ZXJ0ZXg7XG4gIH1cbiAgXG4gIHN0YXRpYyBmcm9tQ29vcmRpbmF0ZVR1cGxlKGNvb3JkaW5hdGVUdXBsZSkge1xuICAgIGNvbnN0IHBvc2l0aW9uID0gY29vcmRpbmF0ZVR1cGxlLnNsaWNlKCksIC8vL1xuICAgICAgICAgIHZlcnRleCA9IG5ldyBWZXJ0ZXgocG9zaXRpb24pO1xuXG4gICAgcmV0dXJuIHZlcnRleDtcbiAgfVxufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBWRVJUSUNFU19MRU5HVEggfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5pbXBvcnQgeyBmaXJzdCwgc2Vjb25kLCB0aGlyZCB9IGZyb20gXCIuLi91dGlsaXRpZXMvYXJyYXlcIjtcbmltcG9ydCB7IHN1YnRyYWN0MywgY3Jvc3MzLCBsZW5ndGgzIH0gZnJvbSBcIi4uL21hdGhzL3ZlY3RvclwiO1xuXG5leHBvcnQgZnVuY3Rpb24gY2xvbmVFZGdlcyhlZGdlcykge1xuICBlZGdlcyA9IGVkZ2VzLm1hcCgoZWRnZSkgPT4ge1xuICAgIGVkZ2UgPSBlZGdlLmNsb25lKCk7ICAvLy9cblxuICAgIHJldHVybiBlZGdlO1xuICB9KTtcblxuICByZXR1cm4gZWRnZXM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjbG9uZU5vcm1hbChub3JtYWwpIHtcbiAgbm9ybWFsID0gbm9ybWFsLmNsb25lKCk7XG4gIFxuICByZXR1cm4gbm9ybWFsO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2xvbmVWZXJ0aWNlcyh2ZXJ0aWNlcykge1xuICB2ZXJ0aWNlcyA9IHZlcnRpY2VzLm1hcCgodmVydGV4KSA9PiB7XG4gICAgdmVydGV4ID0gdmVydGV4LmNsb25lKCk7ICAvLy9cblxuICAgIHJldHVybiB2ZXJ0ZXg7XG4gIH0pO1xuXG4gIHJldHVybiB2ZXJ0aWNlcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbGN1bGF0ZUVkZ2VzKHZlcnRpY2VzLCBFZGdlKSB7XG4gIGNvbnN0IGVkZ2VzID0gdmVydGljZXMubWFwKCh2ZXJ0ZXgsIGluZGV4KSA9PiB7XG4gICAgY29uc3Qgc3RhcnRJbmRleCA9IGluZGV4LCAvLy9cbiAgICAgICAgICBlbmRJbmRleCA9IChzdGFydEluZGV4ICsgMSkgJSBWRVJUSUNFU19MRU5HVEgsXG4gICAgICAgICAgc3RhcnRWZXJ0ZXggPSB2ZXJ0aWNlc1tzdGFydEluZGV4XSxcbiAgICAgICAgICBlbmRWZXJ0ZXggPSB2ZXJ0aWNlc1tlbmRJbmRleF0sXG4gICAgICAgICAgZWRnZSA9IEVkZ2UuZnJvbVN0YXJ0VmVydGV4QW5kRW5kVmVydGV4KHN0YXJ0VmVydGV4LCBlbmRWZXJ0ZXgpO1xuXG4gICAgcmV0dXJuIGVkZ2U7XG4gIH0pO1xuXG4gIHJldHVybiBlZGdlcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbGN1bGF0ZU5vcm1hbCh2ZXJ0aWNlcywgTm9ybWFsKSB7XG4gIGNvbnN0IG5vcm1hbCA9IE5vcm1hbC5mcm9tVmVydGljZXModmVydGljZXMpO1xuXG4gIHJldHVybiBub3JtYWw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjYWxjdWxhdGVBcmVhKHZlcnRpY2VzKSB7XG4gIGNvbnN0IGZpcnN0VmVydGV4ID0gZmlyc3QodmVydGljZXMpLFxuICAgICAgICBzZWNvbmRWZXJ0ZXggPSBzZWNvbmQodmVydGljZXMpLFxuICAgICAgICB0aGlyZFZlcnRleCA9IHRoaXJkKHZlcnRpY2VzKSxcbiAgICAgICAgZmlyc3RWZXJ0ZXhQb3NpdGlvbiA9IGZpcnN0VmVydGV4LmdldFBvc2l0aW9uKCksXG4gICAgICAgIHNlY29uZFZlcnRleFBvc2l0aW9uID0gc2Vjb25kVmVydGV4LmdldFBvc2l0aW9uKCksXG4gICAgICAgIHRoaXJkVmVydGV4UG9zaXRpb24gPSB0aGlyZFZlcnRleC5nZXRQb3NpdGlvbigpLFxuICAgICAgICBmaXJzdEV4dGVudCA9IHN1YnRyYWN0MyhzZWNvbmRWZXJ0ZXhQb3NpdGlvbiwgZmlyc3RWZXJ0ZXhQb3NpdGlvbiksXG4gICAgICAgIHNlY29uZEV4dGVudCA9IHN1YnRyYWN0Myh0aGlyZFZlcnRleFBvc2l0aW9uLCBmaXJzdFZlcnRleFBvc2l0aW9uKSxcbiAgICAgICAgYXJlYSA9IGxlbmd0aDMoY3Jvc3MzKGZpcnN0RXh0ZW50LCBzZWNvbmRFeHRlbnQpKSAvIDI7XG5cbiAgcmV0dXJuIGFyZWE7XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBFZGdlIGZyb20gXCIuL2VkZ2VcIjtcbmltcG9ydCBOb3JtYWwgZnJvbSBcIi4vbm9ybWFsXCI7XG5pbXBvcnQgVmVydGV4IGZyb20gXCIuL3ZlcnRleFwiO1xuXG5pbXBvcnQgeyBhZGQsIHBlcm11dGUgfSBmcm9tIFwiLi4vdXRpbGl0aWVzL2FycmF5XCI7XG5pbXBvcnQgeyBWRVJUSUNFU19MRU5HVEggfSBmcm9tIFwiLi4vY29uc3RhbnRzXCI7XG5pbXBvcnQgeyBjYWxjdWxhdGVFZGdlcywgY2FsY3VsYXRlTm9ybWFsIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9mYWNldFwiO1xuaW1wb3J0IHsgY2FsY3VsYXRlTWlkUG9pbnRQb3NpdGlvbiwgaXNNaWRQb2ludFBvc2l0aW9uVG9PbmVTaWRlT2ZNYXNraW5nRWRnZXMgfSBmcm9tIFwiLi4vdXRpbGl0aWVzL21pZFBvaW50XCI7XG5pbXBvcnQgeyBjYWxjdWxhdGVOb25OdWxsSW50ZXJzZWN0aW9ucyxcbiAgICAgICAgIGNhbGN1bGF0ZU51bGxJbnRlcnNlY3Rpb25JbmRleCxcbiAgICAgICAgIGNhbGN1bGF0ZU5vbk51bGxJbnRlcnNlY3Rpb25JbmRleCxcbiAgICAgICAgIGNhbGN1bGF0ZUludGVybWVkaWF0ZVZlcnRleFBvc2l0aW9ufSBmcm9tIFwiLi4vdXRpbGl0aWVzL2ludGVyc2VjdGlvblwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBGYWNldCB7XG4gIGNvbnN0cnVjdG9yKHZlcnRpY2VzLCBub3JtYWwsIGVkZ2VzKSB7XG4gICAgdGhpcy52ZXJ0aWNlcyA9IHZlcnRpY2VzO1xuICAgIHRoaXMubm9ybWFsID0gbm9ybWFsO1xuICAgIHRoaXMuZWRnZXMgPSBlZGdlcztcbiAgfVxuXG4gIGdldFZlcnRpY2VzKCkge1xuICAgIHJldHVybiB0aGlzLnZlcnRpY2VzO1xuICB9XG5cbiAgZ2V0Tm9ybWFsKCkge1xuICAgIHJldHVybiB0aGlzLm5vcm1hbDtcbiAgfVxuXG4gIGdldEVkZ2VzKCkge1xuICAgIHJldHVybiB0aGlzLmVkZ2VzO1xuICB9XG4gIFxuICBnZXRWZXJ0ZXhQb3NpdGlvbnMoKSB7XG4gICAgY29uc3QgdmVydGV4UG9zaXRpb25zID0gdGhpcy52ZXJ0aWNlcy5tYXAoKHZlcnRleCkgPT4ge1xuICAgICAgY29uc3QgdmVydGV4UG9zaXRpb24gPSB2ZXJ0ZXguZ2V0UG9zaXRpb24oKTtcblxuICAgICAgcmV0dXJuIHZlcnRleFBvc2l0aW9uO1xuICAgIH0pO1xuICAgIFxuICAgIHJldHVybiB2ZXJ0ZXhQb3NpdGlvbnM7XG4gIH1cbiAgXG4gIGdldFZlcnRleE5vcm1hbHMoKSB7XG4gICAgY29uc3Qgbm9ybWFsRXh0ZW50ID0gdGhpcy5ub3JtYWwuZ2V0RXh0ZW50KCksXG4gICAgICAgICAgdmVydGV4Tm9ybWFsID0gbm9ybWFsRXh0ZW50LCAgLy8vXG4gICAgICAgICAgdmVydGV4Tm9ybWFscyA9IFtcbiAgICAgICAgICAgIHZlcnRleE5vcm1hbCxcbiAgICAgICAgICAgIHZlcnRleE5vcm1hbCxcbiAgICAgICAgICAgIHZlcnRleE5vcm1hbCxcbiAgICAgICAgICBdO1xuICAgIFxuICAgIHJldHVybiB2ZXJ0ZXhOb3JtYWxzO1xuICB9XG4gIFxuICBnZXRWZXJ0ZXhJbmRleGVzKGluZGV4KSB7XG4gICAgY29uc3QgdmVydGV4SW5kZXggPSBpbmRleCAqIDMsXG4gICAgICAgICAgdmVydGV4SW5kZXhlcyA9IFtcbiAgICAgICAgICAgIHZlcnRleEluZGV4ICsgMCxcbiAgICAgICAgICAgIHZlcnRleEluZGV4ICsgMSxcbiAgICAgICAgICAgIHZlcnRleEluZGV4ICsgMixcbiAgICAgICAgICBdO1xuICAgIFxuICAgIHJldHVybiB2ZXJ0ZXhJbmRleGVzO1xuICB9XG5cbiAgaXNNYXNrZWQobWFza2luZ0ZhY2V0KSB7XG4gICAgY29uc3QgbWFza2luZ0VkZ2VzID0gbWFza2luZ0ZhY2V0LmdldE1hc2tpbmdFZGdlcygpLFxuICAgICAgICAgIG1pZFBvaW50UG9zaXRpb24gPSBjYWxjdWxhdGVNaWRQb2ludFBvc2l0aW9uKHRoaXMudmVydGljZXMpLFxuICAgICAgICAgIG1pZFBvaW50UG9zaXRpb25Ub09uZVNpZGVPZk1hc2tpbmdFZGdlcyA9IGlzTWlkUG9pbnRQb3NpdGlvblRvT25lU2lkZU9mTWFza2luZ0VkZ2VzKG1pZFBvaW50UG9zaXRpb24sIG1hc2tpbmdFZGdlcyksXG4gICAgICAgICAgbWFza2VkID0gbWlkUG9pbnRQb3NpdGlvblRvT25lU2lkZU9mTWFza2luZ0VkZ2VzOyAgLy8vXG4gICAgXG4gICAgcmV0dXJuIG1hc2tlZDtcbiAgfVxuXG4gIHBlcm11dGUocGxhY2VzKSB7XG4gICAgdGhpcy52ZXJ0aWNlcyA9IHBlcm11dGUodGhpcy52ZXJ0aWNlcywgcGxhY2VzKTtcblxuICAgIHRoaXMubm9ybWFsID0gY2FsY3VsYXRlTm9ybWFsKHRoaXMudmVydGljZXMsIE5vcm1hbCk7XG5cbiAgICB0aGlzLmVkZ2VzID0gY2FsY3VsYXRlRWRnZXModGhpcy52ZXJ0aWNlcywgRWRnZSk7XG4gIH1cblxuICByb3RhdGUocm90YXRpb25RdWF0ZXJuaW9uKSB7XG4gICAgdGhpcy52ZXJ0aWNlcy5mb3JFYWNoKCh2ZXJ0ZXgpID0+IHtcbiAgICAgIHZlcnRleC5yb3RhdGUocm90YXRpb25RdWF0ZXJuaW9uKTtcbiAgICB9KTtcblxuICAgIHRoaXMubm9ybWFsID0gY2FsY3VsYXRlTm9ybWFsKHRoaXMudmVydGljZXMsIE5vcm1hbCk7XG5cbiAgICB0aGlzLmVkZ2VzID0gY2FsY3VsYXRlRWRnZXModGhpcy52ZXJ0aWNlcywgRWRnZSk7XG4gIH1cblxuICBhcHBseVRyYW5zZm9ybSh0cmFuc2Zvcm0pIHtcbiAgICB0aGlzLnZlcnRpY2VzLmZvckVhY2goKHZlcnRleCkgPT4ge1xuICAgICAgdmVydGV4LmFwcGx5VHJhbnNmb3JtKHRyYW5zZm9ybSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLm5vcm1hbCA9IGNhbGN1bGF0ZU5vcm1hbCh0aGlzLnZlcnRpY2VzLCBOb3JtYWwpO1xuXG4gICAgdGhpcy5lZGdlcyA9IGNhbGN1bGF0ZUVkZ2VzKHRoaXMudmVydGljZXMsIEVkZ2UpO1xuICB9XG5cbiAgc3BsaXRXaXRoSW50ZXJzZWN0aW9ucyhpbnRlcnNlY3Rpb25zLCBzbWFsbGVyRmFjZXRzLCBtYXJnaW5PZkVycm9yKSB7XG4gICAgY29uc3Qgbm9uTnVsbEludGVyc2VjdGlvbnMgPSBjYWxjdWxhdGVOb25OdWxsSW50ZXJzZWN0aW9ucyhpbnRlcnNlY3Rpb25zKSxcbiAgICAgICAgICBub25OdWxsSW50ZXJzZWN0aW9uc0xlbmd0aCA9IG5vbk51bGxJbnRlcnNlY3Rpb25zLmxlbmd0aDtcblxuICAgIHN3aXRjaCAobm9uTnVsbEludGVyc2VjdGlvbnNMZW5ndGgpIHtcbiAgICAgIGNhc2UgMiA6XG4gICAgICAgIHRoaXMuc3BsaXRXaXRoVHdvTm9uTnVsbEludGVyc2VjdGlvbnMoaW50ZXJzZWN0aW9ucywgc21hbGxlckZhY2V0cywgbWFyZ2luT2ZFcnJvcik7XG4gICAgICAgIGJyZWFrO1xuXG4gICAgICBjYXNlIDEgOlxuICAgICAgICB0aGlzLnNwbGl0V2l0aE9uZU5vbk51bGxJbnRlcnNlY3Rpb24oaW50ZXJzZWN0aW9ucywgc21hbGxlckZhY2V0cywgbWFyZ2luT2ZFcnJvcik7XG4gICAgICAgIGJyZWFrO1xuXG4gICAgICBjYXNlIDAgOlxuICAgICAgICB0aGlzLnNwbGl0V2l0aE5vTm9uTnVsbEludGVyc2VjdGlvbnMoaW50ZXJzZWN0aW9ucywgc21hbGxlckZhY2V0cywgbWFyZ2luT2ZFcnJvcik7XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuICBcbiAgc3BsaXRXaXRoVHdvTm9uTnVsbEludGVyc2VjdGlvbnMoaW50ZXJzZWN0aW9ucywgc21hbGxlckZhY2V0cywgbWFyZ2luT2ZFcnJvcikge1xuICAgIGNvbnN0IG51bGxJbnRlcnNlY3Rpb25JbmRleCA9IGNhbGN1bGF0ZU51bGxJbnRlcnNlY3Rpb25JbmRleChpbnRlcnNlY3Rpb25zKSxcbiAgICAgICAgICBwbGFjZXMgPSAoVkVSVElDRVNfTEVOR1RIIC0gbnVsbEludGVyc2VjdGlvbkluZGV4KSAlIFZFUlRJQ0VTX0xFTkdUSDtcblxuICAgIGludGVyc2VjdGlvbnMgPSBwZXJtdXRlKGludGVyc2VjdGlvbnMsIHBsYWNlcyk7XG5cbiAgICBpbnRlcnNlY3Rpb25zID0gaW50ZXJzZWN0aW9ucy5zbGljZSgxKTsgLy8vXG5cbiAgICB0aGlzLnBlcm11dGUocGxhY2VzKTtcblxuICAgIGNvbnN0IHN0YXJ0VmVydGV4UG9zaXRpb25JbmRleGVzID0gWyAxLCAyIF0sXG4gICAgICAgICAgZW5kVmVydGV4UG9zaXRpb25JbmRleGVzID0gWyAyLCAwIF0sXG4gICAgICAgICAgaW5kZXhUdXBsZXMgPSBbXG5cbiAgICAgICAgICAgIFsgMCwgMSwgMyBdLFxuICAgICAgICAgICAgWyAzLCA0LCAwIF0sXG4gICAgICAgICAgICBbIDMsIDIsIDQgXSxcblxuICAgICAgICAgIF07XG5cbiAgICB0aGlzLnNwbGl0V2l0aEluZGV4VHVwbGVzQW5kSW50ZXJzZWN0aW9ucyhzdGFydFZlcnRleFBvc2l0aW9uSW5kZXhlcywgZW5kVmVydGV4UG9zaXRpb25JbmRleGVzLCBpbmRleFR1cGxlcywgaW50ZXJzZWN0aW9ucywgc21hbGxlckZhY2V0cywgbWFyZ2luT2ZFcnJvcik7XG4gIH1cblxuICBzcGxpdFdpdGhPbmVOb25OdWxsSW50ZXJzZWN0aW9uKGludGVyc2VjdGlvbnMsIHNtYWxsZXJGYWNldHMsIG1hcmdpbk9mRXJyb3IpIHtcbiAgICBjb25zdCBub25OdWxsSW50ZXJzZWN0aW9uSW5kZXggPSBjYWxjdWxhdGVOb25OdWxsSW50ZXJzZWN0aW9uSW5kZXgoaW50ZXJzZWN0aW9ucyksXG4gICAgICAgICAgcGxhY2VzID0gKFZFUlRJQ0VTX0xFTkdUSCAtIG5vbk51bGxJbnRlcnNlY3Rpb25JbmRleCkgJSBWRVJUSUNFU19MRU5HVEg7XG5cbiAgICBpbnRlcnNlY3Rpb25zID0gcGVybXV0ZShpbnRlcnNlY3Rpb25zLCBwbGFjZXMpO1xuXG4gICAgaW50ZXJzZWN0aW9ucyA9IGludGVyc2VjdGlvbnMuc2xpY2UoMCwgMSk7ICAvLy9cblxuICAgIHRoaXMucGVybXV0ZShwbGFjZXMpO1xuXG4gICAgY29uc3Qgc3RhcnRWZXJ0ZXhQb3NpdGlvbkluZGV4ZXMgPSBbIDAgXSxcbiAgICAgICAgICBlbmRWZXJ0ZXhQb3NpdGlvbkluZGV4ZXMgPSBbIDEgXSxcbiAgICAgICAgICBpbmRleFR1cGxlcyA9IFtcblxuICAgICAgICAgICAgWyAwLCAzLCAyIF0sXG4gICAgICAgICAgICBbIDMsIDEsIDIgXSxcblxuICAgICAgICAgIF07XG5cbiAgICB0aGlzLnNwbGl0V2l0aEluZGV4VHVwbGVzQW5kSW50ZXJzZWN0aW9ucyhzdGFydFZlcnRleFBvc2l0aW9uSW5kZXhlcywgZW5kVmVydGV4UG9zaXRpb25JbmRleGVzLCBpbmRleFR1cGxlcywgaW50ZXJzZWN0aW9ucywgc21hbGxlckZhY2V0cywgbWFyZ2luT2ZFcnJvcik7XG4gIH1cblxuICBzcGxpdFdpdGhOb05vbk51bGxJbnRlcnNlY3Rpb25zKGludGVyc2VjdGlvbnMsIHNtYWxsZXJGYWNldHMsIG1hcmdpbk9mRXJyb3IpIHtcbiAgICBjb25zdCBzbWFsbGVyRmFjZXQgPSB0aGlzLmZyb21WZXJ0aWNlc0FuZE1hcmdpbk9mRXJyb3IodGhpcy52ZXJ0aWNlcywgbWFyZ2luT2ZFcnJvcik7ICAvLy9cblxuICAgIHNtYWxsZXJGYWNldHMucHVzaChzbWFsbGVyRmFjZXQpO1xuICB9XG5cbiAgc3BsaXRXaXRoSW5kZXhUdXBsZXNBbmRJbnRlcnNlY3Rpb25zKHN0YXJ0VmVydGV4UG9zaXRpb25JbmRleGVzLCBlbmRWZXJ0ZXhQb3NpdGlvbkluZGV4ZXMsIGluZGV4VHVwbGVzLCBpbnRlcnNlY3Rpb25zLCBzbWFsbGVyRmFjZXRzLCBtYXJnaW5PZkVycm9yKSB7XG4gICAgY29uc3QgdmVydGV4UG9zaXRpb25zID0gdGhpcy5nZXRWZXJ0ZXhQb3NpdGlvbnMoKSxcbiAgICAgICAgICBpbnRlcm1lZGlhdGVWZXJ0ZXhQb3NpdGlvbnMgPSBpbnRlcnNlY3Rpb25zLm1hcCgoaW50ZXJzZWN0aW9uLCBpbmRleCkgPT4ge1xuICAgICAgICAgICAgY29uc3Qgc3RhcnRWZXJ0ZXhQb3NpdGlvbkluZGV4ID0gc3RhcnRWZXJ0ZXhQb3NpdGlvbkluZGV4ZXNbaW5kZXhdLFxuICAgICAgICAgICAgICAgICAgZW5kVmVydGV4UG9zaXRpb25JbmRleCA9IGVuZFZlcnRleFBvc2l0aW9uSW5kZXhlc1tpbmRleF0sXG4gICAgICAgICAgICAgICAgICBzdGFydFZlcnRleFBvc2l0aW9uID0gdmVydGV4UG9zaXRpb25zW3N0YXJ0VmVydGV4UG9zaXRpb25JbmRleF0sXG4gICAgICAgICAgICAgICAgICBlbmRWZXJ0ZXhQb3NpdGlvbiA9IHZlcnRleFBvc2l0aW9uc1tlbmRWZXJ0ZXhQb3NpdGlvbkluZGV4XSxcbiAgICAgICAgICAgICAgICAgIGludGVybWVkaWF0ZVZlcnRleFBvc2l0aW9uID0gY2FsY3VsYXRlSW50ZXJtZWRpYXRlVmVydGV4UG9zaXRpb24oc3RhcnRWZXJ0ZXhQb3NpdGlvbiwgZW5kVmVydGV4UG9zaXRpb24sIGludGVyc2VjdGlvbik7XG5cbiAgICAgICAgICAgIHJldHVybiBpbnRlcm1lZGlhdGVWZXJ0ZXhQb3NpdGlvbjtcbiAgICAgICAgICB9KTtcblxuICAgIGFkZCh2ZXJ0ZXhQb3NpdGlvbnMsIGludGVybWVkaWF0ZVZlcnRleFBvc2l0aW9ucyk7XG5cbiAgICBpbmRleFR1cGxlcy5mb3JFYWNoKChpbmRleFR1cGxlKSA9PiB7XG4gICAgICBjb25zdCBwb3NpdGlvbnMgPSB2ZXJ0ZXhQb3NpdGlvbnMsICAvLy9cbiAgICAgICAgICAgIGluZGV4ZXMgPSBpbmRleFR1cGxlLCAgLy8vXG4gICAgICAgICAgICBmYWNldCA9IHRoaXMsIFxuICAgICAgICAgICAgc21hbGxlckZhY2V0ID0gc21hbGxlckZhY2V0RnJvbVBvc2l0aW9uc0luZGV4ZXNGYWNldEFuZE1hcmdpbk9mRXJyb3IocG9zaXRpb25zLCBpbmRleGVzLCBmYWNldCwgbWFyZ2luT2ZFcnJvcik7XG5cbiAgICAgIGlmIChzbWFsbGVyRmFjZXQgIT09IG51bGwpIHtcbiAgICAgICAgc21hbGxlckZhY2V0cy5wdXNoKHNtYWxsZXJGYWNldCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cbn1cblxuZnVuY3Rpb24gc21hbGxlckZhY2V0RnJvbVBvc2l0aW9uc0luZGV4ZXNGYWNldEFuZE1hcmdpbk9mRXJyb3IocG9zaXRpb25zLCBpbmRleGVzLCBmYWNldCwgbWFyZ2luT2ZFcnJvcikge1xuICBjb25zdCB2ZXJ0aWNlcyA9IGluZGV4ZXMubWFwKChpbmRleCkgPT4ge1xuICAgICAgICAgIGxldCBwb3NpdGlvbiA9IHBvc2l0aW9uc1tpbmRleF07XG4gICAgXG4gICAgICAgICAgcG9zaXRpb24gPSBwb3NpdGlvbi5zbGljZSgpOyAvLy9cbiAgICBcbiAgICAgICAgICBjb25zdCB2ZXJ0ZXggPSBWZXJ0ZXguZnJvbVBvc2l0aW9uKHBvc2l0aW9uKTtcblxuICAgICAgICAgIHJldHVybiB2ZXJ0ZXg7XG4gICAgICAgIH0pLFxuICAgICAgICBzbWFsbGVyRmFjZXQgPSBmYWNldC5mcm9tVmVydGljZXNBbmRNYXJnaW5PZkVycm9yKHZlcnRpY2VzLCBtYXJnaW5PZkVycm9yKTtcblxuICByZXR1cm4gc21hbGxlckZhY2V0O1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgRWRnZSBmcm9tIFwiLi4vZWRnZVwiO1xuaW1wb3J0IEZhY2V0IGZyb20gXCIuLi9mYWNldFwiO1xuaW1wb3J0IE5vcm1hbCBmcm9tIFwiLi4vbm9ybWFsXCI7XG5pbXBvcnQgVmVydGV4IGZyb20gXCIuLi92ZXJ0ZXhcIjtcblxuaW1wb3J0IHsgaXNBcHByb3hpbWF0ZWx5RXF1YWxUb1plcm8gfSBmcm9tIFwiLi4vLi4vdXRpbGl0aWVzL2FwcHJveGltYXRlXCI7XG5pbXBvcnQgeyB2ZXJ0aWNlc0Zyb21Db29yZGluYXRlVHVwbGVzQW5kSW5kZXhUdXBsZSB9IGZyb20gXCIuLi8uLi91dGlsaXRpZXMvdmVydGljZXNcIjtcbmltcG9ydCB7IGNsb25lRWRnZXMsIGNsb25lTm9ybWFsLCBjbG9uZVZlcnRpY2VzLCBjYWxjdWxhdGVBcmVhLCBjYWxjdWxhdGVFZGdlcywgY2FsY3VsYXRlTm9ybWFsIH0gZnJvbSBcIi4uLy4uL3V0aWxpdGllcy9mYWNldFwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb2xvdXJlZEZhY2V0IGV4dGVuZHMgRmFjZXQge1xuICBjb25zdHJ1Y3Rvcih2ZXJ0aWNlcywgbm9ybWFsLCBlZGdlcywgcmdiYSkge1xuICAgIHN1cGVyKHZlcnRpY2VzLCBub3JtYWwsIGVkZ2VzKTtcbiAgICBcbiAgICB0aGlzLnJnYmEgPSByZ2JhO1xuICB9XG5cbiAgZ2V0VmVydGV4Q29sb3VycygpIHtcbiAgICBjb25zdCB2ZXJ0ZXhDb2xvdXIgPSB0aGlzLnJnYmEsIC8vL1xuICAgICAgICAgIHZlcnRleENvbG91cnMgPSBbXG4gICAgICAgICAgICB2ZXJ0ZXhDb2xvdXIsXG4gICAgICAgICAgICB2ZXJ0ZXhDb2xvdXIsXG4gICAgICAgICAgICB2ZXJ0ZXhDb2xvdXIsXG4gICAgICAgICAgXTtcbiAgICBcbiAgICByZXR1cm4gdmVydGV4Q29sb3VycztcbiAgfVxuXG4gIGZyb21WZXJ0aWNlc0FuZE1hcmdpbk9mRXJyb3IodmVydGljZXMsIG1hcmdpbk9mRXJyb3IpIHtcbiAgICBsZXQgY29sb3VyZWRGYWNldCA9IG51bGw7XG5cbiAgICBjb25zdCBhcmVhID0gY2FsY3VsYXRlQXJlYSh2ZXJ0aWNlcyksXG4gICAgICAgICAgYXJlYUFwcHJveGltYXRlbHlFcXVhbFRvWmVybyA9IGlzQXBwcm94aW1hdGVseUVxdWFsVG9aZXJvKGFyZWEsIG1hcmdpbk9mRXJyb3IpO1xuXG4gICAgaWYgKCFhcmVhQXBwcm94aW1hdGVseUVxdWFsVG9aZXJvKSB7XG4gICAgICBjb25zdCBub3JtYWwgPSBjYWxjdWxhdGVOb3JtYWwodmVydGljZXMsIE5vcm1hbCksXG4gICAgICAgICAgICBlZGdlcyA9IGNhbGN1bGF0ZUVkZ2VzKHZlcnRpY2VzLCBFZGdlKTtcblxuICAgICAgY29sb3VyZWRGYWNldCA9IG5ldyBDb2xvdXJlZEZhY2V0KHZlcnRpY2VzLCBub3JtYWwsIGVkZ2VzLCB0aGlzLnJnYmEpO1xuICAgIH1cblxuICAgIHJldHVybiBjb2xvdXJlZEZhY2V0O1xuICB9XG5cbiAgY2xvbmUoKSB7XG4gICAgbGV0IHZlcnRpY2VzID0gdGhpcy5nZXRWZXJ0aWNlcygpLFxuICAgICAgICBub3JtYWwgPSB0aGlzLmdldE5vcm1hbCgpLFxuICAgICAgICBlZGdlcyA9IHRoaXMuZ2V0RWRnZXMoKTtcblxuICAgIHZlcnRpY2VzID0gY2xvbmVWZXJ0aWNlcyh2ZXJ0aWNlcyk7XG4gICAgbm9ybWFsID0gY2xvbmVOb3JtYWwobm9ybWFsKTtcbiAgICBlZGdlcyA9IGNsb25lRWRnZXMoZWRnZXMpO1xuXG4gICAgY29uc3QgY29sb3VyZWRGYWNldCA9IG5ldyBDb2xvdXJlZEZhY2V0KHZlcnRpY2VzLCBub3JtYWwsIGVkZ2VzLCB0aGlzLnJnYmEpO1xuXG4gICAgcmV0dXJuIGNvbG91cmVkRmFjZXQ7XG4gIH1cblxuICBzdGF0aWMgZnJvbUNvb3JkaW5hdGVUdXBsZXNJbmRleFR1cGxlQ29sb3VyQW5kTWFyZ2luT2ZFcnJvcihjb29yZGluYXRlVHVwbGVzLCBpbmRleFR1cGxlLCBjb2xvdXIsIG1hcmdpbk9mRXJyb3IpIHtcbiAgICBsZXQgY29sb3VyZWRGYWNldCA9IG51bGw7XG5cbiAgICBjb25zdCB2ZXJ0aWNlcyA9IHZlcnRpY2VzRnJvbUNvb3JkaW5hdGVUdXBsZXNBbmRJbmRleFR1cGxlKGNvb3JkaW5hdGVUdXBsZXMsIGluZGV4VHVwbGUsIFZlcnRleCksXG4gICAgICAgICAgYXJlYSA9IGNhbGN1bGF0ZUFyZWEodmVydGljZXMpLFxuICAgICAgICAgIGFyZWFBcHByb3hpbWF0ZWx5RXF1YWxUb1plcm8gPSBpc0FwcHJveGltYXRlbHlFcXVhbFRvWmVybyhhcmVhLCBtYXJnaW5PZkVycm9yKTtcblxuICAgIGlmICghYXJlYUFwcHJveGltYXRlbHlFcXVhbFRvWmVybykge1xuICAgICAgY29uc3Qgbm9ybWFsID0gY2FsY3VsYXRlTm9ybWFsKHZlcnRpY2VzLCBOb3JtYWwpLFxuICAgICAgICAgICAgZWRnZXMgPSBjYWxjdWxhdGVFZGdlcyh2ZXJ0aWNlcywgRWRnZSksXG4gICAgICAgICAgICByZ2JhID0gWyAuLi5jb2xvdXIsIDEgXTsgIC8vL1xuXG4gICAgICBjb2xvdXJlZEZhY2V0ID0gbmV3IENvbG91cmVkRmFjZXQodmVydGljZXMsIG5vcm1hbCwgZWRnZXMsIHJnYmEpO1xuICAgIH1cblxuICAgIHJldHVybiBjb2xvdXJlZEZhY2V0O1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBDYW52YXNFbGVtZW50IGZyb20gXCIuLi8uLi9lbGVtZW50L2NhbnZhc1wiO1xuaW1wb3J0IENvbG91cmVkRmFjZXQgZnJvbSBcIi4uLy4uL3ByaW1pdGl2ZS9mYWNldC9jb2xvdXJlZFwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBDb2xvdXJlZENhbnZhc0VsZW1lbnQgZXh0ZW5kcyBDYW52YXNFbGVtZW50IHtcbiAgY29uc3RydWN0b3IobWFza1JlZmVyZW5jZSwgdHJhbnNmb3JtLCBmYWNldHMsIG1hc2tzLCBjb29yZGluYXRlcywgaW5kZXhlcywgY29sb3VyKSB7XG4gICAgc3VwZXIobWFza1JlZmVyZW5jZSwgdHJhbnNmb3JtLCBmYWNldHMsIG1hc2tzKTtcblxuICAgIHRoaXMuY29vcmRpbmF0ZXMgPSBjb29yZGluYXRlcztcbiAgICB0aGlzLmluZGV4ZXMgPSBpbmRleGVzO1xuICAgIHRoaXMuY29sb3VyID0gY29sb3VyO1xuICB9XG5cbiAgY3JlYXRlRmFjZXRzKG1hcmdpbk9mRXJyb3IpIHtcbiAgICBzdXBlci5jcmVhdGVGYWNldHMobWFyZ2luT2ZFcnJvcik7XG5cbiAgICBjb25zdCBpbmRleFR1cGxlcyA9IHRoaXMuaW5kZXhlcywgIC8vL1xuICAgICAgICAgIGZhY2V0cyA9IGluZGV4VHVwbGVzLnJlZHVjZSgoZmFjZXRzLCBpbmRleFR1cGxlKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBjb29yZGluYXRlVHVwbGVzID0gdGhpcy5jb29yZGluYXRlcywgLy8vXG4gICAgICAgICAgICAgICAgICBjb2xvdXJlZEZhY2V0ID0gQ29sb3VyZWRGYWNldC5mcm9tQ29vcmRpbmF0ZVR1cGxlc0luZGV4VHVwbGVDb2xvdXJBbmRNYXJnaW5PZkVycm9yKGNvb3JkaW5hdGVUdXBsZXMsIGluZGV4VHVwbGUsIHRoaXMuY29sb3VyLCBtYXJnaW5PZkVycm9yKSxcbiAgICAgICAgICAgICAgICAgIGZhY2V0ID0gY29sb3VyZWRGYWNldDsgIC8vL1xuXG4gICAgICAgICAgICBpZiAoZmFjZXQgIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgZmFjZXRzLnB1c2goZmFjZXQpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICByZXR1cm4gZmFjZXRzO1xuICAgICAgICAgIH0sIFtdKTtcblxuICAgIHRoaXMuc2V0RmFjZXRzKGZhY2V0cyk7XG4gIH1cblxuICBhZGRGYWNldHMoY29sb3VyUmVuZGVyZXIsIHRleHR1cmVSZW5kZXJlcikge1xuICAgIGNvbnN0IGZhY2V0cyA9IHRoaXMuZ2V0RmFjZXRzKCk7XG5cbiAgICBjb2xvdXJSZW5kZXJlci5hZGRGYWNldHMoZmFjZXRzKTtcblxuICAgIHN1cGVyLmFkZEZhY2V0cyhjb2xvdXJSZW5kZXJlciwgdGV4dHVyZVJlbmRlcmVyKTtcbiAgfVxuXG4gIHN0YXRpYyBmcm9tUHJvcGVydGllcyhDbGFzcywgcHJvcGVydGllcywgY29vcmRpbmF0ZXMsIGluZGV4ZXMsIGNvbG91ciwgLi4ucmVtYWluaW5nQXJndW1lbnRzKSB7IHJldHVybiBDYW52YXNFbGVtZW50LmZyb21Qcm9wZXJ0aWVzKENsYXNzLCBwcm9wZXJ0aWVzLCBjb29yZGluYXRlcywgaW5kZXhlcywgY29sb3VyLCAuLi5yZW1haW5pbmdBcmd1bWVudHMpOyB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IHJvdGF0ZVZlcnRpY2VzIH0gZnJvbSBcIi4uL3V0aWxpdGllcy92ZXJ0aWNlc1wiO1xuaW1wb3J0IHsgaW52ZXJ0MiwgaW52ZXJ0MyB9IGZyb20gXCIuLi9tYXRocy9tYXRyaXhcIjtcbmltcG9ydCB7IGZpcnN0LCBzZWNvbmQsIHRoaXJkIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9hcnJheVwiO1xuaW1wb3J0IHsgY2FsY3VsYXRlQXJiaXRyYXJ5Um90YXRpb25RdWF0ZXJuaW9uIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9xdWF0ZXJuaW9uXCI7XG5pbXBvcnQgeyBhZGQyLCBtdWx0aXBseTIsIHRyYW5zZm9ybTIsIHRyYW5zZm9ybTMgfSBmcm9tIFwiLi4vbWF0aHMvdmVjdG9yXCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBjbG9uZVRleHR1cmVDb29yZGluYXRlVHVwbGVzKHRleHR1cmVDb29yZGluYXRlVHVwbGVzKSB7XG4gIHRleHR1cmVDb29yZGluYXRlVHVwbGVzID0gdGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMubWFwKCh0ZXh0dXJlQ29vcmRpbmF0ZVR1cGxlKSA9PiB7XG4gICAgdGV4dHVyZUNvb3JkaW5hdGVUdXBsZSA9IHRleHR1cmVDb29yZGluYXRlVHVwbGUuc2xpY2UoKTsgIC8vL1xuXG4gICAgcmV0dXJuIHRleHR1cmVDb29yZGluYXRlVHVwbGU7XG4gIH0pO1xuXG4gIHJldHVybiB0ZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbGN1bGF0ZU1hcHBlZFRleHR1cmVDb29yZGluYXRlVHVwbGVzKHRleHR1cmVDb29yZGluYXRlVHVwbGVzLCBleHRlbnQpIHtcbiAgY29uc3QgeyBsZWZ0LCBib3R0b20sIHdpZHRoLCBoZWlnaHQgfSA9IGV4dGVudCxcbiAgICAgICAgbWFwcGVkVGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMgPSB0ZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcy5tYXAoKHRleHR1cmVDb29yZGluYXRlVHVwbGUpID0+IHtcbiAgICAgICAgICBjb25zdCBtYXBwZWRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlID0gYWRkMihtdWx0aXBseTIodGV4dHVyZUNvb3JkaW5hdGVUdXBsZSwgWyB3aWR0aCwgaGVpZ2h0IF0gKSwgWyBsZWZ0LCBib3R0b20gXSk7XG5cbiAgICAgICAgICByZXR1cm4gbWFwcGVkVGV4dHVyZUNvb3JkaW5hdGVUdXBsZTtcbiAgICAgICAgfSk7XG5cbiAgcmV0dXJuIG1hcHBlZFRleHR1cmVDb29yZGluYXRlVHVwbGVzO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsY3VsYXRlQWRqdXN0ZWRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyh2ZXJ0aWNlcywgbm9ybWFsLCBwYXJlbnRWZXJ0aWNlcywgdGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMpIHtcbiAgY29uc3QgYXJiaXRyYXJ5Um90YXRpb25RdWF0ZXJuaW9uID0gY2FsY3VsYXRlQXJiaXRyYXJ5Um90YXRpb25RdWF0ZXJuaW9uKG5vcm1hbCksXG4gICAgICAgIHJvdGF0aW9uUXVhdGVybmlvbiA9IGFyYml0cmFyeVJvdGF0aW9uUXVhdGVybmlvbjsgLy8vXG5cbiAgY29uc3Qgcm90YXRlZFZlcnRpY2VzID0gcm90YXRlVmVydGljZXModmVydGljZXMsIHJvdGF0aW9uUXVhdGVybmlvbik7XG5cbiAgcGFyZW50VmVydGljZXMgPSByb3RhdGVWZXJ0aWNlcyhwYXJlbnRWZXJ0aWNlcywgcm90YXRpb25RdWF0ZXJuaW9uKTtcblxuICB2ZXJ0aWNlcyA9IHJvdGF0ZWRWZXJ0aWNlczsgIC8vL1xuXG4gIGNvbnN0IGZpcnN0VmVydGV4ID0gZmlyc3QodmVydGljZXMpLFxuICAgICAgICBzZWNvbmRWZXJ0ZXggPSBzZWNvbmQodmVydGljZXMpLFxuICAgICAgICB0aGlyZFZlcnRleCA9IHRoaXJkKHZlcnRpY2VzKSxcbiAgICAgICAgZmlyc3RQYXJlbnRWZXJ0ZXggPSBmaXJzdChwYXJlbnRWZXJ0aWNlcyksXG4gICAgICAgIHNlY29uZFBhcmVudFZlcnRleCA9IHNlY29uZChwYXJlbnRWZXJ0aWNlcyksXG4gICAgICAgIHRoaXJkUGFyZW50VmVydGV4ID0gdGhpcmQocGFyZW50VmVydGljZXMpLFxuICAgICAgICBmaXJzdFRleHR1cmVDb29yZGluYXRlVHVwbGUgPSBmaXJzdCh0ZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyksXG4gICAgICAgIHNlY29uZFRleHR1cmVDb29yZGluYXRlVHVwbGUgPSBzZWNvbmQodGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMpLFxuICAgICAgICB0aGlyZFRleHR1cmVDb29yZGluYXRlVHVwbGUgPSB0aGlyZCh0ZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyksXG4gICAgICAgIGZpcnN0VmVydGV4UG9zaXRpb24gPSBmaXJzdFZlcnRleC5nZXRQb3NpdGlvbigpLFxuICAgICAgICBzZWNvbmRWZXJ0ZXhQb3NpdGlvbiA9IHNlY29uZFZlcnRleC5nZXRQb3NpdGlvbigpLFxuICAgICAgICB0aGlyZFZlcnRleFBvc2l0aW9uID0gdGhpcmRWZXJ0ZXguZ2V0UG9zaXRpb24oKSxcbiAgICAgICAgZmlyc3RQYXJlbnRWZXJ0ZXhQb3NpdGlvbiA9IGZpcnN0UGFyZW50VmVydGV4LmdldFBvc2l0aW9uKCksXG4gICAgICAgIHNlY29uZFBhcmVudFZlcnRleFBvc2l0aW9uID0gc2Vjb25kUGFyZW50VmVydGV4LmdldFBvc2l0aW9uKCksXG4gICAgICAgIHRoaXJkUGFyZW50VmVydGV4UG9zaXRpb24gPSB0aGlyZFBhcmVudFZlcnRleC5nZXRQb3NpdGlvbigpLFxuICAgICAgICBSMXggPSBmaXJzdFZlcnRleFBvc2l0aW9uWzBdLCAgLy8vXG4gICAgICAgIFIxeSA9IGZpcnN0VmVydGV4UG9zaXRpb25bMV0sICAvLy9cbiAgICAgICAgUjJ4ID0gc2Vjb25kVmVydGV4UG9zaXRpb25bMF0sIC8vL1xuICAgICAgICBSMnkgPSBzZWNvbmRWZXJ0ZXhQb3NpdGlvblsxXSwgLy8vXG4gICAgICAgIFIzeCA9IHRoaXJkVmVydGV4UG9zaXRpb25bMF0sICAvLy9cbiAgICAgICAgUjN5ID0gdGhpcmRWZXJ0ZXhQb3NpdGlvblsxXSwgIC8vL1xuICAgICAgICBQMXggPSBmaXJzdFBhcmVudFZlcnRleFBvc2l0aW9uWzBdLCAvLy9cbiAgICAgICAgUDJ4ID0gc2Vjb25kUGFyZW50VmVydGV4UG9zaXRpb25bMF0sIC8vL1xuICAgICAgICBQM3ggPSB0aGlyZFBhcmVudFZlcnRleFBvc2l0aW9uWzBdLCAvLy9cbiAgICAgICAgUDF5ID0gZmlyc3RQYXJlbnRWZXJ0ZXhQb3NpdGlvblsxXSwgLy8vXG4gICAgICAgIFAyeSA9IHNlY29uZFBhcmVudFZlcnRleFBvc2l0aW9uWzFdLCAvLy9cbiAgICAgICAgUDN5ID0gdGhpcmRQYXJlbnRWZXJ0ZXhQb3NpdGlvblsxXSwgLy8vXG4gICAgICAgIFAxdSA9IGZpcnN0VGV4dHVyZUNvb3JkaW5hdGVUdXBsZVswXSwgLy8vXG4gICAgICAgIFAxdiA9IGZpcnN0VGV4dHVyZUNvb3JkaW5hdGVUdXBsZVsxXSwgLy8vXG4gICAgICAgIFAydSA9IHNlY29uZFRleHR1cmVDb29yZGluYXRlVHVwbGVbMF0sIC8vL1xuICAgICAgICBQMnYgPSBzZWNvbmRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlWzFdLCAvLy9cbiAgICAgICAgUDN1ID0gdGhpcmRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlWzBdLCAvLy9cbiAgICAgICAgUDN2ID0gdGhpcmRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlWzFdLCAvLy9cbiAgICAgICAgdGV4dHVyZUNvb3JkaW5hdGVzTWF0cml4ID0gaW52ZXJ0MyhbIDEsIDEsIDEsIFAxdSwgUDJ1LCBQM3UsIFAxdiwgUDJ2LCBQM3YgXSksXG4gICAgICAgIGZpcnN0VHJhbnNmb3JtZWRQYXJlbnRWZXJ0aWNlc0NvbXBvbmVudCA9IHRyYW5zZm9ybTMoWyBQMXgsIFAyeCwgUDN4IF0sIHRleHR1cmVDb29yZGluYXRlc01hdHJpeCksXG4gICAgICAgIHNlY29uZFRyYW5zZm9ybWVkUGFyZW50VmVydGljZXNDb21wb25lbnQgPSB0cmFuc2Zvcm0zKFsgUDF5LCBQMnksIFAzeSBdLCB0ZXh0dXJlQ29vcmRpbmF0ZXNNYXRyaXgpLFxuICAgICAgICBPeCA9IGZpcnN0VHJhbnNmb3JtZWRQYXJlbnRWZXJ0aWNlc0NvbXBvbmVudFswXSwgIC8vL1xuICAgICAgICBVeCA9IGZpcnN0VHJhbnNmb3JtZWRQYXJlbnRWZXJ0aWNlc0NvbXBvbmVudFsxXSwgIC8vL1xuICAgICAgICBWeCA9IGZpcnN0VHJhbnNmb3JtZWRQYXJlbnRWZXJ0aWNlc0NvbXBvbmVudFsyXSwgIC8vL1xuICAgICAgICBPeSA9IHNlY29uZFRyYW5zZm9ybWVkUGFyZW50VmVydGljZXNDb21wb25lbnRbMF0sICAvLy9cbiAgICAgICAgVXkgPSBzZWNvbmRUcmFuc2Zvcm1lZFBhcmVudFZlcnRpY2VzQ29tcG9uZW50WzFdLCAgLy8vXG4gICAgICAgIFZ5ID0gc2Vjb25kVHJhbnNmb3JtZWRQYXJlbnRWZXJ0aWNlc0NvbXBvbmVudFsyXSwgIC8vL1xuICAgICAgICB0cmFuc2Zvcm1lZFBhcmVudFZlcnRpY2VzTWF0cml4ID0gaW52ZXJ0MihbIFV4LCBVeSwgVngsIFZ5IF0pLFxuICAgICAgICBmaXJzdEFkanVzdGVkVGV4dHVyZUNvb3JkaW5hdGUgPSB0cmFuc2Zvcm0yKFsgUjF4IC0gT3gsIFIxeSAtIE95IF0sIHRyYW5zZm9ybWVkUGFyZW50VmVydGljZXNNYXRyaXgpLFxuICAgICAgICBzZWNvbmRBZGp1c3RlZFRleHR1cmVDb29yZGluYXRlID0gdHJhbnNmb3JtMihbIFIyeCAtIE94LCBSMnkgLSBPeSBdLCB0cmFuc2Zvcm1lZFBhcmVudFZlcnRpY2VzTWF0cml4KSxcbiAgICAgICAgdGhpcmRBZGp1c3RlZFRleHR1cmVDb29yZGluYXRlID0gdHJhbnNmb3JtMihbIFIzeCAtIE94LCBSM3kgLSBPeSBdLCB0cmFuc2Zvcm1lZFBhcmVudFZlcnRpY2VzTWF0cml4KSxcbiAgICAgICAgYWRqdXN0ZWRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlID0gW1xuICAgICAgICAgIGZpcnN0QWRqdXN0ZWRUZXh0dXJlQ29vcmRpbmF0ZSxcbiAgICAgICAgICBzZWNvbmRBZGp1c3RlZFRleHR1cmVDb29yZGluYXRlLFxuICAgICAgICAgIHRoaXJkQWRqdXN0ZWRUZXh0dXJlQ29vcmRpbmF0ZSxcbiAgICAgICAgXTtcblxuICByZXR1cm4gYWRqdXN0ZWRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgRWRnZSBmcm9tIFwiLi4vZWRnZVwiO1xuaW1wb3J0IEZhY2V0IGZyb20gXCIuLi9mYWNldFwiO1xuaW1wb3J0IE5vcm1hbCBmcm9tIFwiLi4vbm9ybWFsXCI7XG5pbXBvcnQgVmVydGV4IGZyb20gXCIuLi92ZXJ0ZXhcIjtcblxuaW1wb3J0IHsgcGVybXV0ZSB9IGZyb20gXCIuLi8uLi91dGlsaXRpZXMvYXJyYXlcIjtcbmltcG9ydCB7IGlzQXBwcm94aW1hdGVseUVxdWFsVG9aZXJvIH0gZnJvbSBcIi4uLy4uL3V0aWxpdGllcy9hcHByb3hpbWF0ZVwiO1xuaW1wb3J0IHsgdmVydGljZXNGcm9tQ29vcmRpbmF0ZVR1cGxlc0FuZEluZGV4VHVwbGUgfSBmcm9tIFwiLi4vLi4vdXRpbGl0aWVzL3ZlcnRpY2VzXCI7XG5pbXBvcnQgeyBjbG9uZUVkZ2VzLCBjbG9uZU5vcm1hbCwgY2xvbmVWZXJ0aWNlcywgY2FsY3VsYXRlQXJlYSwgY2FsY3VsYXRlRWRnZXMsIGNhbGN1bGF0ZU5vcm1hbCB9IGZyb20gXCIuLi8uLi91dGlsaXRpZXMvZmFjZXRcIjtcbmltcG9ydCB7IGNsb25lVGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMsIGNhbGN1bGF0ZU1hcHBlZFRleHR1cmVDb29yZGluYXRlVHVwbGVzLCBjYWxjdWxhdGVBZGp1c3RlZFRleHR1cmVDb29yZGluYXRlVHVwbGVzIH0gZnJvbSBcIi4uLy4uL3V0aWxpdGllcy90ZXh0dXJlXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRleHR1cmVkRmFjZXQgZXh0ZW5kcyBGYWNldCB7XG4gIGNvbnN0cnVjdG9yKHZlcnRpY2VzLCBub3JtYWwsIGVkZ2VzLCBpbWFnZU5hbWUsIHRleHR1cmVDb29yZGluYXRlVHVwbGVzKSB7XG4gICAgc3VwZXIodmVydGljZXMsIG5vcm1hbCwgZWRnZXMpO1xuXG4gICAgdGhpcy5pbWFnZU5hbWUgPSBpbWFnZU5hbWU7XG5cbiAgICB0aGlzLnRleHR1cmVDb29yZGluYXRlVHVwbGVzID0gdGV4dHVyZUNvb3JkaW5hdGVUdXBsZXM7XG4gIH1cblxuICBnZXRJbWFnZU5hbWUoKSB7XG4gICAgcmV0dXJuIHRoaXMuaW1hZ2VOYW1lO1xuICB9XG5cbiAgZ2V0VGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMoKSB7XG4gICAgcmV0dXJuIHRoaXMudGV4dHVyZUNvb3JkaW5hdGVUdXBsZXM7XG4gIH1cblxuICBnZXRNYXBwZWRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyhpbWFnZU1hcEpTT04pIHtcbiAgICBjb25zdCBqc29uID0gaW1hZ2VNYXBKU09OW3RoaXMuaW1hZ2VOYW1lXSxcbiAgICAgICAgICBleHRlbnQgPSBqc29uLCAgLy8vXG4gICAgICAgICAgbWFwcGVkVGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMgPSBjYWxjdWxhdGVNYXBwZWRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyh0aGlzLnRleHR1cmVDb29yZGluYXRlVHVwbGVzLCBleHRlbnQpO1xuXG4gICAgcmV0dXJuIG1hcHBlZFRleHR1cmVDb29yZGluYXRlVHVwbGVzO1xuICB9XG5cbiAgcGVybXV0ZShwbGFjZXMpIHtcbiAgICBzdXBlci5wZXJtdXRlKHBsYWNlcyk7XG5cbiAgICB0aGlzLnRleHR1cmVDb29yZGluYXRlVHVwbGVzID0gcGVybXV0ZSh0aGlzLnRleHR1cmVDb29yZGluYXRlVHVwbGVzLCBwbGFjZXMpO1xuICB9XG5cbiAgZnJvbVZlcnRpY2VzQW5kTWFyZ2luT2ZFcnJvcih2ZXJ0aWNlcywgbWFyZ2luT2ZFcnJvcikge1xuICAgIGxldCB0ZXh0dXJlZEZhY2V0ID0gbnVsbDtcblxuICAgIGNvbnN0IGFyZWEgPSBjYWxjdWxhdGVBcmVhKHZlcnRpY2VzKSxcbiAgICAgICAgICBhcmVhQXBwcm94aW1hdGVseUVxdWFsVG9aZXJvID0gaXNBcHByb3hpbWF0ZWx5RXF1YWxUb1plcm8oYXJlYSwgbWFyZ2luT2ZFcnJvcik7XG5cbiAgICBpZiAoIWFyZWFBcHByb3hpbWF0ZWx5RXF1YWxUb1plcm8pIHtcbiAgICAgIGNvbnN0IG5vcm1hbCA9IGNhbGN1bGF0ZU5vcm1hbCh2ZXJ0aWNlcywgTm9ybWFsKSxcbiAgICAgICAgICAgIHBhcmVudFZlcnRpY2VzID0gdGhpcy52ZXJ0aWNlcywgLy8vXG4gICAgICAgICAgICBhZGp1c3RlZFRleHR1cmVDb29yZGluYXRlVHVwbGUgPSBjYWxjdWxhdGVBZGp1c3RlZFRleHR1cmVDb29yZGluYXRlVHVwbGVzKHZlcnRpY2VzLCBub3JtYWwsIHBhcmVudFZlcnRpY2VzLCB0aGlzLnRleHR1cmVDb29yZGluYXRlVHVwbGVzKSxcbiAgICAgICAgICAgIGVkZ2VzID0gY2FsY3VsYXRlRWRnZXModmVydGljZXMsIEVkZ2UpLFxuICAgICAgICAgICAgaW1hZ2VOYW1lID0gdGhpcy5pbWFnZU5hbWUsXG4gICAgICAgICAgICB0ZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyA9IGFkanVzdGVkVGV4dHVyZUNvb3JkaW5hdGVUdXBsZTsgIC8vL1xuXG4gICAgICB0ZXh0dXJlZEZhY2V0ID0gbmV3IFRleHR1cmVkRmFjZXQodmVydGljZXMsIG5vcm1hbCwgZWRnZXMsIGltYWdlTmFtZSwgdGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMpO1xuICAgIH1cblxuICAgIHJldHVybiB0ZXh0dXJlZEZhY2V0O1xuICB9XG5cbiAgY2xvbmUoKSB7XG4gICAgbGV0IHZlcnRpY2VzID0gdGhpcy5nZXRWZXJ0aWNlcygpLFxuICAgICAgICBub3JtYWwgPSB0aGlzLmdldE5vcm1hbCgpLFxuICAgICAgICBlZGdlcyA9IHRoaXMuZ2V0RWRnZXMoKTtcblxuICAgIHZlcnRpY2VzID0gY2xvbmVWZXJ0aWNlcyh2ZXJ0aWNlcyk7XG4gICAgbm9ybWFsID0gY2xvbmVOb3JtYWwobm9ybWFsKTtcbiAgICBlZGdlcyA9IGNsb25lRWRnZXMoZWRnZXMpO1xuXG4gICAgY29uc3QgaW1hZ2VOYW1lID0gdGhpcy5pbWFnZU5hbWUsIC8vL1xuICAgICAgICAgIHRleHR1cmVDb29yZGluYXRlVHVwbGVzID0gY2xvbmVUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyh0aGlzLnRleHR1cmVDb29yZGluYXRlVHVwbGVzKSxcbiAgICAgICAgICB0ZXh0dXJlZEZhY2V0ID0gbmV3IFRleHR1cmVkRmFjZXQodmVydGljZXMsIG5vcm1hbCwgZWRnZXMsIGltYWdlTmFtZSwgdGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMpO1xuXG4gICAgcmV0dXJuIHRleHR1cmVkRmFjZXQ7XG4gIH1cblxuICBzdGF0aWMgZnJvbVRleHR1cmVDb29yZGluYXRlVHVwbGVzQ29vcmRpbmF0ZXNUdXBsZXNJbmRleFR1cGxlSW1hZ2VOYW1lQW5kTWFyZ2luT2ZFcnJvcih0ZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcywgY29vcmRpbmF0ZVR1cGxlcywgaW5kZXhUdXBsZSwgaW1hZ2VOYW1lLCBtYXJnaW5PZkVycm9yKSB7XG4gICAgbGV0IHRleHR1cmVkRmFjZXQgPSBudWxsO1xuXG4gICAgY29uc3QgdmVydGljZXMgPSB2ZXJ0aWNlc0Zyb21Db29yZGluYXRlVHVwbGVzQW5kSW5kZXhUdXBsZShjb29yZGluYXRlVHVwbGVzLCBpbmRleFR1cGxlLCBWZXJ0ZXgpLFxuICAgICAgICAgIGFyZWEgPSBjYWxjdWxhdGVBcmVhKHZlcnRpY2VzKSxcbiAgICAgICAgICBhcmVhQXBwcm94aW1hdGVseUVxdWFsVG9aZXJvID0gaXNBcHByb3hpbWF0ZWx5RXF1YWxUb1plcm8oYXJlYSwgbWFyZ2luT2ZFcnJvcik7XG5cbiAgICBpZiAoIWFyZWFBcHByb3hpbWF0ZWx5RXF1YWxUb1plcm8pIHtcbiAgICAgIGNvbnN0IG5vcm1hbCA9IGNhbGN1bGF0ZU5vcm1hbCh2ZXJ0aWNlcywgTm9ybWFsKSxcbiAgICAgICAgICAgIGVkZ2VzID0gY2FsY3VsYXRlRWRnZXModmVydGljZXMsIEVkZ2UpO1xuXG4gICAgICB0ZXh0dXJlZEZhY2V0ID0gbmV3IFRleHR1cmVkRmFjZXQodmVydGljZXMsIG5vcm1hbCwgZWRnZXMsIGltYWdlTmFtZSwgdGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMpO1xuICAgIH1cblxuICAgIHJldHVybiB0ZXh0dXJlZEZhY2V0O1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBDYW52YXNFbGVtZW50IGZyb20gXCIuLi8uLi9lbGVtZW50L2NhbnZhc1wiO1xuaW1wb3J0IFRleHR1cmVkRmFjZXQgZnJvbSBcIi4uLy4uL3ByaW1pdGl2ZS9mYWNldC90ZXh0dXJlZFwiO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBUZXh0dXJlZENhbnZhc0VsZW1lbnQgZXh0ZW5kcyBDYW52YXNFbGVtZW50IHtcbiAgY29uc3RydWN0b3IobWFza1JlZmVyZW5jZSwgdHJhbnNmb3JtLCBmYWNldHMsIG1hc2tzLCBjb29yZGluYXRlcywgaW5kZXhlcywgaW1hZ2VOYW1lLCB0ZXh0dXJlQ29vcmRpbmF0ZXMpIHtcbiAgICBzdXBlcihtYXNrUmVmZXJlbmNlLCB0cmFuc2Zvcm0sIGZhY2V0cywgbWFza3MpO1xuXG4gICAgdGhpcy5jb29yZGluYXRlcyA9IGNvb3JkaW5hdGVzO1xuICAgIHRoaXMuaW5kZXhlcyA9IGluZGV4ZXM7XG4gICAgdGhpcy5pbWFnZU5hbWUgPSBpbWFnZU5hbWU7XG4gICAgdGhpcy50ZXh0dXJlQ29vcmRpbmF0ZXMgPSB0ZXh0dXJlQ29vcmRpbmF0ZXM7XG4gIH1cblxuICBjcmVhdGVGYWNldHMobWFyZ2luT2ZFcnJvcikge1xuICAgIHN1cGVyLmNyZWF0ZUZhY2V0cyhtYXJnaW5PZkVycm9yKTtcblxuICAgIGNvbnN0IGluZGV4VHVwbGVzID0gdGhpcy5pbmRleGVzLCAgLy8vXG4gICAgICAgICAgZmFjZXRzID0gaW5kZXhUdXBsZXMucmVkdWNlKChmYWNldHMsIGluZGV4VHVwbGUsIGluZGV4KSA9PiB7XG4gICAgICAgICAgICAgIGNvbnN0IHZlcnRleFRleHR1cmVDb29yZGluYXRlVHVwbGVzID0gdGhpcy50ZXh0dXJlQ29vcmRpbmF0ZXNbaW5kZXhdLCAvLy9cbiAgICAgICAgICAgICAgICAgICAgY29vcmRpbmF0ZVR1cGxlcyA9IHRoaXMuY29vcmRpbmF0ZXMsIC8vL1xuICAgICAgICAgICAgICAgICAgICB0ZXh0dXJlZEZhY2V0ID0gVGV4dHVyZWRGYWNldC5mcm9tVGV4dHVyZUNvb3JkaW5hdGVUdXBsZXNDb29yZGluYXRlc1R1cGxlc0luZGV4VHVwbGVJbWFnZU5hbWVBbmRNYXJnaW5PZkVycm9yKHZlcnRleFRleHR1cmVDb29yZGluYXRlVHVwbGVzLCBjb29yZGluYXRlVHVwbGVzLCBpbmRleFR1cGxlLCB0aGlzLmltYWdlTmFtZSwgbWFyZ2luT2ZFcnJvciksXG4gICAgICAgICAgICAgICAgICAgIGZhY2V0ID0gdGV4dHVyZWRGYWNldDsgIC8vL1xuXG4gICAgICAgICAgICBpZiAoZmFjZXQgIT09IG51bGwpIHtcbiAgICAgICAgICAgICAgZmFjZXRzLnB1c2goZmFjZXQpO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICByZXR1cm4gZmFjZXRzO1xuICAgICAgICAgIH0sIFtdKTtcblxuICAgIHRoaXMuc2V0RmFjZXRzKGZhY2V0cyk7XG4gIH1cblxuICBhZGRGYWNldHMoY29sb3VyUmVuZGVyZXIsIHRleHR1cmVSZW5kZXJlcikge1xuICAgIGNvbnN0IGZhY2V0cyA9IHRoaXMuZ2V0RmFjZXRzKCk7XG5cbiAgICB0ZXh0dXJlUmVuZGVyZXIuYWRkRmFjZXRzKGZhY2V0cyk7XG5cbiAgICBzdXBlci5hZGRGYWNldHMoY29sb3VyUmVuZGVyZXIsIHRleHR1cmVSZW5kZXJlcik7XG4gIH1cblxuICBzdGF0aWMgZnJvbVByb3BlcnRpZXMoQ2xhc3MsIHByb3BlcnRpZXMsIGNvb3JkaW5hdGVzLCBpbmRleGVzLCBpbWFnZU5hbWUsIHRleHR1cmVDb29yZGluYXRlcywgLi4ucmVtYWluaW5nQXJndW1lbnRzKSB7IHJldHVybiBDYW52YXNFbGVtZW50LmZyb21Qcm9wZXJ0aWVzKENsYXNzLCBwcm9wZXJ0aWVzLCBjb29yZGluYXRlcywgaW5kZXhlcywgaW1hZ2VOYW1lLCB0ZXh0dXJlQ29vcmRpbmF0ZXMsIC4uLnJlbWFpbmluZ0FyZ3VtZW50cyk7IH1cbn1cbiIsICIndXNlIHN0cmljdCc7XG5cbmV4cG9ydCB7IGRlZmF1bHQgYXMgQ2FudmFzIH0gZnJvbSBcIi4vY2FudmFzXCI7XG5leHBvcnQgeyBkZWZhdWx0IGFzIFJlYWN0IH0gZnJvbSBcIi4vcmVhY3RcIjtcbmV4cG9ydCB7IGRlZmF1bHQgYXMgTWFzayB9IGZyb20gXCIuL2VsZW1lbnQvbWFza1wiO1xuZXhwb3J0IHsgZGVmYXVsdCBhcyBQYXJ0IH0gZnJvbSBcIi4vZWxlbWVudC9wYXJ0XCI7XG5leHBvcnQgeyBkZWZhdWx0IGFzIFNjZW5lIH0gZnJvbSBcIi4vZWxlbWVudC9zY2VuZVwiO1xuZXhwb3J0IHsgZGVmYXVsdCBhcyBDYW1lcmEgfSBmcm9tIFwiLi9lbGVtZW50L2NhbWVyYVwiO1xuZXhwb3J0IHsgZGVmYXVsdCBhcyBHYW1pbmdDYW1lcmEgfSBmcm9tIFwiLi9lbGVtZW50L2NhbWVyYS9nYW1pbmdcIjtcbmV4cG9ydCB7IGRlZmF1bHQgYXMgRGVzaWduQ2FtZXJhIH0gZnJvbSBcIi4vZWxlbWVudC9jYW1lcmEvZGVzaWduXCI7XG5leHBvcnQgeyBkZWZhdWx0IGFzIENhbnZhc0VsZW1lbnQgfSBmcm9tIFwiLi9lbGVtZW50L2NhbnZhc1wiO1xuZXhwb3J0IHsgZGVmYXVsdCBhcyBwcmVsb2FkVXRpbGl0aWVzIH0gZnJvbSBcIi4vdXRpbGl0aWVzL3ByZWxvYWRcIjtcbmV4cG9ydCB7IGRlZmF1bHQgYXMgQ29sb3VyZWRDYW52YXNFbGVtZW50IH0gZnJvbSBcIi4vZWxlbWVudC9jYW52YXMvY29sb3VyZWRcIjtcbmV4cG9ydCB7IGRlZmF1bHQgYXMgVGV4dHVyZWRDYW52YXNFbGVtZW50IH0gZnJvbSBcIi4vZWxlbWVudC9jYW52YXMvdGV4dHVyZWRcIjtcblxuZXhwb3J0IHsgZGVmYXVsdCBhcyB2ZWN0b3JNYXRocyB9IGZyb20gXCIuL21hdGhzL3ZlY3RvclwiO1xuZXhwb3J0IHsgZGVmYXVsdCBhcyBtYXRyaXhNYXRocyB9IGZyb20gXCIuL21hdGhzL21hdHJpeFwiO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBDb2xvdXJlZENhbnZhc0VsZW1lbnQgfSBmcm9tIFwiLi4vLi4vaW5kZXhcIjsgLy8vXG5cbmNvbnN0IGNvb3JkaW5hdGVzID0gW1xuXG4gICAgICAgIFsgMCwgMCwgMCBdLFxuICAgICAgICBbIDEsIDAsIDAgXSxcbiAgICAgICAgWyAwLCAxLCAwIF0sXG4gICAgICAgIFsgMSwgMSwgMCBdLFxuXG4gICAgICBdLFxuICAgICAgaW5kZXhlcyA9IFtcblxuICAgICAgICBbIDAsIDEsIDMgXSxcbiAgICAgICAgWyAzLCAyLCAwIF0sXG5cbiAgICAgIF0sXG4gICAgICBkZWZhdWx0Q29sb3VyID0gWyAxLCAwLCAwIF07XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIENvbG91cmVkU3F1YXJlIGV4dGVuZHMgQ29sb3VyZWRDYW52YXNFbGVtZW50IHtcbiAgc3RhdGljIGZyb21Qcm9wZXJ0aWVzKHByb3BlcnRpZXMpIHtcbiAgXHRjb25zdCB7IGNvbG91ciA9IGRlZmF1bHRDb2xvdXIgfSA9IHByb3BlcnRpZXMsXG5cdFx0XHQgICAgY29sb3VyZWRTcXVhcmUgPSBDb2xvdXJlZENhbnZhc0VsZW1lbnQuZnJvbVByb3BlcnRpZXMoQ29sb3VyZWRTcXVhcmUsIHByb3BlcnRpZXMsIGNvb3JkaW5hdGVzLCBpbmRleGVzLCBjb2xvdXIpO1xuXG4gIFx0cmV0dXJuIGNvbG91cmVkU3F1YXJlO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCBDb2xvdXJlZFNxdWFyZSBmcm9tIFwiLi9jb2xvdXJlZFNxdWFyZVwiO1xuXG5jb25zdCBGYWNlID0gKHByb3BlcnRpZXMpID0+IHtcbiAgY29uc3QgeyBjb2xvdXIgfSA9IHByb3BlcnRpZXM7XG5cbiAgcmV0dXJuIChcblxuICAgIDxDb2xvdXJlZFNxdWFyZSBjb2xvdXI9e2NvbG91cn0gcG9zaXRpb249e1sgLTAuNSwgLTAuNSwgKzAuNSBdfSAvPlxuXG4gICk7XG59O1xuXG5leHBvcnQgZGVmYXVsdCBGYWNlO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgRmFjZSBmcm9tIFwiLi9mYWNlXCI7XG5cbmNvbnN0IGRlZmF1bHRDb2xvdXIgPSBbIDEsIDEsIDAgXTtcblxuY29uc3QgQ3ViZSA9IChwcm9wZXJ0aWVzKSA9PiB7XG4gIGNvbnN0IHsgY29sb3VyID0gZGVmYXVsdENvbG91ciB9ID0gcHJvcGVydGllcztcblxuICByZXR1cm4gKFtcblxuICAgIDxGYWNlIGNvbG91cj17Y29sb3VyfSByb3RhdGlvbnM9e1sgICAwLCAgIDAsIDAgXX0gLz4sXG4gICAgPEZhY2UgY29sb3VyPXtjb2xvdXJ9IHJvdGF0aW9ucz17WyArOTAsICAgMCwgMCBdfSAvPixcbiAgICA8RmFjZSBjb2xvdXI9e2NvbG91cn0gcm90YXRpb25zPXtbICAgMCwgKzkwLCAwIF19IC8+LFxuXG4gICAgPEZhY2UgY29sb3VyPXtjb2xvdXJ9IHJvdGF0aW9ucz17WyAxODAsICAgMCwgMCBdfSAvPixcbiAgICA8RmFjZSBjb2xvdXI9e2NvbG91cn0gcm90YXRpb25zPXtbIC05MCwgICAwLCAwIF19IC8+LFxuICAgIDxGYWNlIGNvbG91cj17Y29sb3VyfSByb3RhdGlvbnM9e1sgICAwLCAtOTAsIDAgXX0gLz4sXG5cbiAgXSk7XG59O1xuXG5leHBvcnQgZGVmYXVsdCBDdWJlO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBDYW52YXMsIFNjZW5lLCBQYXJ0LCBEZXNpZ25DYW1lcmEgfSBmcm9tIFwiLi4vaW5kZXhcIjsgIC8vL1xuXG5pbXBvcnQgQ3ViZSBmcm9tIFwiLi9lbGVtZW50L2N1YmVcIjtcblxuY29uc3QgY3ViZUV4YW1wbGUgPSAoKSA9PiB7XG4gIGNvbnN0IGNhbnZhcyA9IG5ldyBDYW52YXMoKTtcblxuICByZXR1cm4gKFxuXG4gICAgPFNjZW5lIGNhbnZhcz17Y2FudmFzfSA+XG4gICAgICA8UGFydD5cbiAgICAgICAgPEN1YmUgY29sb3VyPXtbIDAsIDEsIDAgXX0gLz5cbiAgICAgIDwvUGFydD5cbiAgICAgIDxEZXNpZ25DYW1lcmEgcGVyc2lzdCAvPlxuICAgIDwvU2NlbmU+XG5cbiAgKTtcbn07XG5cbmV4cG9ydCBkZWZhdWx0IGN1YmVFeGFtcGxlO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBUZXh0dXJlZENhbnZhc0VsZW1lbnQgfSBmcm9tIFwiLi4vLi4vaW5kZXhcIjsgLy8vXG5cbmNvbnN0IGNvb3JkaW5hdGVzID0gW1xuXG4gICAgICAgIFsgMCwgMCwgMCBdLFxuICAgICAgICBbIDEsIDAsIDAgXSxcbiAgICAgICAgWyAwLCAxLCAwIF0sXG4gICAgICAgIFsgMSwgMSwgMCBdLFxuXG4gICAgICBdLFxuICAgICAgaW5kZXhlcyA9IFtcblxuICAgICAgICBbIDAsIDEsIDMgXSxcbiAgICAgICAgWyAzLCAyLCAwIF0sXG5cbiAgICAgIF0sXG4gICAgICBkZWZhdWx0SW1hZ2VOYW1lID0gXCJwbGFzdGVyLmpwZ1wiLFxuICAgICAgZGVmYXVsdFRleHR1cmVDb29yZGluYXRlcyA9IFtcblxuICAgICAgICBbIFsgMCwgMCBdLCBbIDIsIDAgXSwgWyAyLCAyIF0gXSxcbiAgICAgICAgWyBbIDIsIDIgXSwgWyAwLCAyIF0sIFsgMCwgMCBdIF0sXG5cbiAgICAgIF07XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFRleHR1cmVkUXVhZHJhbmdsZSBleHRlbmRzIFRleHR1cmVkQ2FudmFzRWxlbWVudCB7XG4gIHN0YXRpYyBmcm9tUHJvcGVydGllcyhwcm9wZXJ0aWVzKSB7XG4gICAgY29uc3QgeyBpbWFnZU5hbWUgPSBkZWZhdWx0SW1hZ2VOYW1lLCB0ZXh0dXJlQ29vcmRpbmF0ZXMgPSBkZWZhdWx0VGV4dHVyZUNvb3JkaW5hdGVzIH0gPSBwcm9wZXJ0aWVzLFxuICAgICAgICAgIHRleHR1cmVkUXVhZHJhbmdsZSA9IFRleHR1cmVkQ2FudmFzRWxlbWVudC5mcm9tUHJvcGVydGllcyhUZXh0dXJlZFF1YWRyYW5nbGUsIHByb3BlcnRpZXMsIGNvb3JkaW5hdGVzLCBpbmRleGVzLCBpbWFnZU5hbWUsIHRleHR1cmVDb29yZGluYXRlcyk7XG5cbiAgICByZXR1cm4gdGV4dHVyZWRRdWFkcmFuZ2xlO1xuICB9XG59XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IENhbnZhcywgU2NlbmUsIFBhcnQsIE1hc2ssIERlc2lnbkNhbWVyYSwgcHJlbG9hZFV0aWxpdGllcyB9IGZyb20gXCIuLi9pbmRleFwiOyAgLy8vXG5cbmltcG9ydCBDb2xvdXJlZFNxdWFyZSBmcm9tIFwiLi9lbGVtZW50L2NvbG91cmVkU3F1YXJlXCI7XG5pbXBvcnQgVGV4dHVyZWRRdWFkcmFuZ2xlIGZyb20gXCIuL2VsZW1lbnQvdGV4dHVyZWRRdWFkcmFuZ2xlXCI7XG5cbmNvbnN0IHsgcHJlbG9hZEltYWdlcyB9ID0gcHJlbG9hZFV0aWxpdGllcyxcbiAgICAgIHsgaG9zdCwgaW1hZ2VOYW1lcywgaW1hZ2VEaXJlY3RvcnlVUkkgfSA9IGdsb2JhbFRoaXM7XG5cbmNvbnN0IHRpbGluZ0V4YW1wbGUgPSAoKSA9PiB7XG4gIHByZWxvYWRJbWFnZXMoaG9zdCwgaW1hZ2VOYW1lcywgaW1hZ2VEaXJlY3RvcnlVUkksIChpbWFnZXMsIGltYWdlTmFtZXMpID0+IHtcbiAgICBjb25zdCBjYW52YXMgPSBuZXcgQ2FudmFzKCk7XG5cbiAgICByZXR1cm4gKFxuXG4gICAgICA8U2NlbmUgY2FudmFzPXtjYW52YXN9ID5cbiAgICAgICAgPFBhcnQgaW1hZ2VzPXtpbWFnZXN9IGltYWdlTmFtZXM9e2ltYWdlTmFtZXN9IGltYWdlVGlsaW5nID5cbiAgICAgICAgICA8TWFzayByZWZlcmVuY2U9XCJtYXNrXCI+XG4gICAgICAgICAgICA8Q29sb3VyZWRTcXVhcmUgc2NhbGU9e1sgMC4yNSwgMC4yNSwgMSBdfSBwb3NpdGlvbj17WyAwLjEyNSwgMC4xMjUsIDAuMTI1IF19IC8+XG4gICAgICAgICAgPC9NYXNrPlxuICAgICAgICAgIDxUZXh0dXJlZFF1YWRyYW5nbGUgcG9zaXRpb249e1sgMCwgMCwgMCBdfSBpbWFnZU5hbWU9XCJmbG9vcmJvYXJkcy5qcGdcIiBtYXNrUmVmZXJlbmNlPVwibWFza1wiIC8+XG4gICAgICAgICAgPFRleHR1cmVkUXVhZHJhbmdsZSBwb3NpdGlvbj17WyAtMC41LCAtMC41LCAtMC41IF19IGltYWdlTmFtZT1cInBhdmluZy5qcGdcIiBtYXNrUmVmZXJlbmNlPVwibWFza1wiIC8+XG4gICAgICAgIDwvUGFydD5cbiAgICAgICAgPERlc2lnbkNhbWVyYS8+XG4gICAgICA8L1NjZW5lPlxuXG4gICAgKTtcbiAgfSk7XG59O1xuXG5leHBvcnQgZGVmYXVsdCB0aWxpbmdFeGFtcGxlO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBDYW52YXMsIFNjZW5lLCBQYXJ0LCBEZXNpZ25DYW1lcmEgfSBmcm9tIFwiLi4vaW5kZXhcIjsgIC8vL1xuXG5pbXBvcnQgQ29sb3VyZWRTcXVhcmUgZnJvbSBcIi4vZWxlbWVudC9jb2xvdXJlZFNxdWFyZVwiO1xuXG5jb25zdCBzaW1wbGVFeGFtcGxlID0gKCkgPT4ge1xuICBjb25zdCBjYW52YXMgPSBuZXcgQ2FudmFzKCk7XG5cbiAgcmV0dXJuIChcblxuICAgIDxTY2VuZSBjYW52YXM9e2NhbnZhc30+XG4gICAgICA8UGFydD5cbiAgICAgICAgPENvbG91cmVkU3F1YXJlIGNvbG91cj17WyAwLCAwLCAxIF19IC8+XG4gICAgICA8L1BhcnQ+XG4gICAgICA8RGVzaWduQ2FtZXJhLz5cbiAgICA8L1NjZW5lPlxuXG4gICk7XG59O1xuXG5leHBvcnQgZGVmYXVsdCBzaW1wbGVFeGFtcGxlO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBDYW52YXMsIFNjZW5lLCBNYXNrLCBQYXJ0LCBEZXNpZ25DYW1lcmEgfSBmcm9tIFwiLi4vaW5kZXhcIjsgIC8vL1xuXG5pbXBvcnQgQ3ViZSBmcm9tIFwiLi9lbGVtZW50L2N1YmVcIjtcblxuY29uc3QgbWFza2luZ0V4YW1wbGUgPSAoKSA9PiB7XG4gIGNvbnN0IGNhbnZhcyA9IG5ldyBDYW52YXMoKTtcblxuICByZXR1cm4gKFxuXG4gICAgPFNjZW5lIGNhbnZhcz17Y2FudmFzfT5cbiAgICAgIDxQYXJ0PlxuICAgICAgICA8TWFzayByZWZlcmVuY2U9XCJxdWFydGVyLXNpemVkLWN1YmVcIj5cbiAgICAgICAgICA8Q3ViZSBzY2FsZT17WyAxLzQsIDEvNCwgMS80IF19IC8+XG4gICAgICAgIDwvTWFzaz5cbiAgICAgICAgPE1hc2sgcmVmZXJlbmNlPVwiaGFsZi1zaXplZC1jdWJlXCI+XG4gICAgICAgICAgPEN1YmUgc2NhbGU9e1sgMS8yLCAxLzIsIDEvMiBdfSBtYXNrUmVmZXJlbmNlPVwicXVhcnRlci1zaXplZC1jdWJlXCIvPlxuICAgICAgICA8L01hc2s+XG4gICAgICAgIDxDdWJlIG1hc2tSZWZlcmVuY2U9XCJoYWxmLXNpemVkLWN1YmVcIiAvPlxuICAgICAgPC9QYXJ0PlxuICAgICAgPERlc2lnbkNhbWVyYS8+XG4gICAgPC9TY2VuZT5cblxuICApO1xufTtcblxuZXhwb3J0IGRlZmF1bHQgbWFza2luZ0V4YW1wbGU7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFRleHR1cmVkQ2FudmFzRWxlbWVudCB9IGZyb20gXCIuLi8uLi9pbmRleFwiOyAvLy9cblxuY29uc3QgY29vcmRpbmF0ZXMgPSBbXG5cbiAgICAgICAgWyAgIDAsIDAsIDAgXSxcbiAgICAgICAgWyAgIDEsIDAsIDAgXSxcbiAgICAgICAgWyAwLjUsIDEsIDAgXSxcblxuICAgICAgXSxcbiAgICAgIGluZGV4ZXMgPSBbXG5cbiAgICAgICAgWyAwLCAxLCAyIF0sXG5cbiAgICAgIF0sXG4gICAgICBkZWZhdWx0SW1hZ2VOYW1lID0gXCJzdHJpcGVzLmpwZ1wiLFxuICAgICAgZGVmYXVsdFRleHR1cmVDb29yZGluYXRlcyA9IFtcblxuICAgICAgICBbIFsgMCwgMCBdLCBbIDEsIDAgXSwgWyAwLjUsIDEgXSBdLFxuXG4gICAgICBdO1xuXG5leHBvcnQgZGVmYXVsdCBjbGFzcyBUZXh0dXJlZFRyaWFuZ2xlIGV4dGVuZHMgVGV4dHVyZWRDYW52YXNFbGVtZW50IHtcbiAgc3RhdGljIGZyb21Qcm9wZXJ0aWVzKHByb3BlcnRpZXMpIHtcbiAgICBjb25zdCB7IGltYWdlTmFtZSA9IGRlZmF1bHRJbWFnZU5hbWUsIHRleHR1cmVDb29yZGluYXRlcyA9IGRlZmF1bHRUZXh0dXJlQ29vcmRpbmF0ZXMgfSA9IHByb3BlcnRpZXMsXG4gICAgICAgICAgdGV4dHVyZWRUcmlhbmdsZSA9IFRleHR1cmVkQ2FudmFzRWxlbWVudC5mcm9tUHJvcGVydGllcyhUZXh0dXJlZFRyaWFuZ2xlLCBwcm9wZXJ0aWVzLCBjb29yZGluYXRlcywgaW5kZXhlcywgaW1hZ2VOYW1lLCB0ZXh0dXJlQ29vcmRpbmF0ZXMpO1xuXG4gICAgcmV0dXJuIHRleHR1cmVkVHJpYW5nbGU7XG4gIH1cbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IFRleHR1cmVkVHJpYW5nbGUgZnJvbSBcIi4vdGV4dHVyZWRUcmlhbmdsZVwiO1xuXG5jb25zdCBTaWRlID0gKHByb3BlcnRpZXMpID0+XG5cbiAgPFRleHR1cmVkVHJpYW5nbGUgc2NhbGU9e1sgMSwgMS9NYXRoLnNxcnQoMiksIDEgXX0gcG9zaXRpb249e1sgLTAuNSwgMCwgMC41IF19IHJvdGF0aW9ucz17WyAtNDUsIDAsIDAgXX0gLz5cblxuO1xuXG5leHBvcnQgZGVmYXVsdCBTaWRlO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgU2lkZSBmcm9tIFwiLi9zaWRlXCI7XG5cbmNvbnN0IFB5cmFtaWQgPSAocHJvcGVydGllcykgPT4gW1xuXG4gIDxTaWRlIC8+LFxuICA8U2lkZSByb3RhdGlvbnM9e1sgMCwgIDkwLCAwIF19IC8+LFxuICA8U2lkZSByb3RhdGlvbnM9e1sgMCwgMTgwLCAwIF19IC8+LFxuICA8U2lkZSByb3RhdGlvbnM9e1sgMCwgMjcwLCAwIF19IC8+LFxuXG5dO1xuXG5leHBvcnQgZGVmYXVsdCBQeXJhbWlkO1xuXG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IFBhcnQsIFNjZW5lLCBDYW52YXMsIEdhbWluZ0NhbWVyYSwgcHJlbG9hZFV0aWxpdGllcyB9IGZyb20gXCIuLi9pbmRleFwiOyAgLy8vXG5cbmltcG9ydCBQeXJhbWlkIGZyb20gXCIuL2VsZW1lbnQvcHlyYW1pZFwiO1xuXG5jb25zdCB7IHByZWxvYWRJbWFnZU1hcCB9ID0gcHJlbG9hZFV0aWxpdGllcyxcbiAgICAgIHsgaG9zdCwgaW1hZ2VNYXBVUkksIGltYWdlTWFwSlNPTiB9ID0gZ2xvYmFsVGhpcztcblxuY29uc3QgcHlyYW1pZEV4YW1wbGUgPSAoKSA9PiB7XG4gIHByZWxvYWRJbWFnZU1hcChob3N0LCBpbWFnZU1hcFVSSSwgaW1hZ2VNYXBKU09OLCAoaW1hZ2VNYXAsIGltYWdlTWFwSlNPTikgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IG5ldyBDYW52YXMoKTtcblxuICAgIHJldHVybiAoXG5cbiAgICAgIDxTY2VuZSBjYW52YXM9e2NhbnZhc30+XG4gICAgICAgIDxQYXJ0IGltYWdlTWFwPXtpbWFnZU1hcH0gaW1hZ2VNYXBKU09OPXtpbWFnZU1hcEpTT059PlxuICAgICAgICAgIDxQeXJhbWlkLz5cbiAgICAgICAgPC9QYXJ0PlxuICAgICAgICA8R2FtaW5nQ2FtZXJhLz5cbiAgICAgIDwvU2NlbmU+XG5cbiAgICApO1xuICB9KTtcbn07XG5cbmV4cG9ydCBkZWZhdWx0IHB5cmFtaWRFeGFtcGxlO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgXCIuL3hnbFwiO1xuXG5pbXBvcnQgY3ViZUV4YW1wbGUgZnJvbSBcIi4vZXhhbXBsZS9jdWJlXCI7XG5pbXBvcnQgdGlsaW5nRXhhbXBsZSBmcm9tIFwiLi9leGFtcGxlL3RpbGluZ1wiO1xuaW1wb3J0IHNpbXBsZUV4YW1wbGUgZnJvbSBcIi4vZXhhbXBsZS9zaW1wbGVcIjtcbmltcG9ydCBtYXNraW5nRXhhbXBsZSBmcm9tIFwiLi9leGFtcGxlL21hc2tpbmdcIjtcbmltcG9ydCBweXJhbWlkRXhhbXBsZSBmcm9tIFwiLi9leGFtcGxlL3B5cmFtaWRcIjtcblxuY29uc3QgZXhhbXBsZSA9IHdpbmRvdy5sb2NhdGlvbi5zZWFyY2guc3Vic3RyaW5nKDEpOyAgLy8vXG5cbnN3aXRjaCAoZXhhbXBsZSkge1xuICBjYXNlIFwiY3ViZVwiOlxuICAgIGN1YmVFeGFtcGxlKCk7XG5cbiAgICBicmVhaztcblxuICBjYXNlIFwidGlsaW5nXCI6XG4gICAgdGlsaW5nRXhhbXBsZSgpO1xuXG4gICAgYnJlYWs7XG5cbiAgY2FzZSBcInNpbXBsZVwiOlxuICAgIHNpbXBsZUV4YW1wbGUoKTtcblxuICAgIGJyZWFrO1xuXG4gIGNhc2UgXCJtYXNraW5nXCI6XG4gICAgbWFza2luZ0V4YW1wbGUoKTtcblxuICAgIGJyZWFrO1xuXG4gIGNhc2UgXCJweXJhbWlkXCI6XG4gICAgcHlyYW1pZEV4YW1wbGUoKTtcblxuICAgIGJyZWFrO1xufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7QUFBQTs7Ozs7Ozs7Ozs7OztZQWNhQSxvQkFBQUE7aUJBQUFBOztZQU5BQyxZQUFBQTtpQkFBQUE7O1lBSEFDLFNBQUFBO2lCQUFBQTs7WUFXQUMsZ0NBQUFBO2lCQUFBQTs7WUFOQUMsZ0JBQUFBO2lCQUFBQTs7WUFPQUMsaUNBQUFBO2lCQUFBQTs7WUFWQUMsV0FBQUE7aUJBQUFBOztZQUVBQyxnQkFBQUE7aUJBQUFBOztZQUxBQyxTQUFBQTtpQkFBQUE7O1lBU0FDLG9CQUFBQTtpQkFBQUE7O1lBREFDLG1CQUFBQTtpQkFBQUE7O1lBR0FDLCtCQUFBQTtpQkFBQUE7O1lBR0FDLHFDQUFBQTtpQkFBQUE7O1lBRUFDLHdDQUFBQTtpQkFBQUE7O1lBZEFDLFNBQUFBO2lCQUFBQTs7WUFLQUMsa0JBQUFBO2lCQUFBQTs7WUFUQUMsUUFBQUE7aUJBQUFBOztZQWlCQUMsd0NBQUFBO2lCQUFBQTs7WUFoQkFDLFFBQUFBO2lCQUFBQTs7O0FBRE4sVUFBTUYsUUFBUTtBQUNkLFVBQU1FLFFBQVE7QUFDZCxVQUFNVixTQUFTO0FBQ2YsVUFBTU4sU0FBUztBQUNmLFVBQU1ZLFNBQVM7QUFDZixVQUFNUixXQUFXO0FBQ2pCLFVBQU1MLFlBQVk7QUFDbEIsVUFBTU0sZ0JBQWdCO0FBQ3RCLFVBQU1ILGdCQUFnQjtBQUN0QixVQUFNVyxrQkFBa0I7QUFDeEIsVUFBTUwsbUJBQW1CO0FBQ3pCLFVBQU1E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a0JBQUFBO0FBQzFELGdCQUFNSSxTQUFTLElBQUlDLE9BQUFBLE9BQU07QUFFekIsaUJBRUUsc0JBQUEsY0FBQ0MsT0FBQUEsT0FBSztZQUFDRjthQUNMLHNCQUFBLGNBQUNHLE9BQUFBLE1BQUk7WUFBQ0o7WUFBb0JILGNBQWNBO2FBQ3RDLHNCQUFBLGNBQUNRLFNBQUFBLFNBQU8sSUFBQSxDQUFBLEdBRVYsc0JBQUEsY0FBQ0MsT0FBQUEsY0FBWSxJQUFBLENBQUE7UUFJbkIsQ0FBQTtNQUNGO1VBRUEsV0FBZVA7Ozs7O0FDMUJmOzs7Ozs7MEVBSXdCOzZFQUNFOzZFQUNBO2dGQUNDO2dGQUNBOzs7Ozs7QUFFM0IsVUFBTVEsVUFBVUMsT0FBT0MsU0FBU0MsT0FBT0MsVUFBVSxDQUFBO0FBRWpELGNBQVFKLFNBQUFBO1FBQ04sS0FBSztBQUNISyxXQUFBQSxHQUFBQSxNQUFBQSxTQUFXO0FBRVg7UUFFRixLQUFLO0FBQ0hDLFdBQUFBLEdBQUFBLFFBQUFBLFNBQWE7QUFFYjtRQUVGLEtBQUs7QUFDSEMsV0FBQUEsR0FBQUEsUUFBQUEsU0FBYTtBQUViO1FBRUYsS0FBSztBQUNIQyxXQUFBQSxHQUFBQSxTQUFBQSxTQUFjO0FBRWQ7UUFFRixLQUFLO0FBQ0hDLFdBQUFBLEdBQUFBLFNBQUFBLFNBQWM7QUFFZDtNQUNKOzs7IiwKICAibmFtZXMiOiBbIkFOR0xFU19NVUxUSVBMSUVSIiwgIkFOT05ZTU9VUyIsICJDQU5WQVMiLCAiREVHUkVFU19UT19SQURJQU5TX01VTFRJUExJRVIiLCAiREVTSUdOX0NBTUVSQSIsICJFWFRfVEVYVFVSRV9GSUxURVJfQU5JU09UUk9QSUMiLCAiRlVOQ1RJT04iLCAiR0FNSU5HX0NBTUVSQSIsICJIRUlHSFQiLCAiSU5WRVJUX01VTFRJUExJRVIiLCAiTUlOSU1VTV9ESVNUQU5DRSIsICJNT1VTRV9XSEVFTF9ERUxUQV9NVUxUSVBMSUVSIiwgIk1PWl9FWFRfVEVYVFVSRV9GSUxURVJfQU5JU09UUk9QSUMiLCAiUkVMQVRJVkVfTU9VU0VfQ09PUkRJTkFURVNfTVVMVElQTElFUiIsICJTVFJJTkciLCAiVkVSVElDRVNfTEVOR1RIIiwgIldFQkdMIiwgIldFQktJVF9FWFRfVEVYVFVSRV9GSUxURVJfQU5JU09UUk9QSUMiLCAiV0lEVEgiLCAiTWF0aCIsICJQSSIsICJERUJVR19MRVZFTCIsICJFUlJPUl9MRVZFTCIsICJGQVRBTF9MRVZFTCIsICJJTkZPX0xFVkVMIiwgIlRSQUNFX0xFVkVMIiwgIldBUk5JTkdfTEVWRUwiLCAiREVMRVRFX01FVEhPRCIsICJHRVRfTUVUSE9EIiwgIk9QVElPTlNfTUVUSE9EIiwgIlBBVENIX01FVEhPRCIsICJQT1NUX01FVEhPRCIsICJQVVRfTUVUSE9EIiwgIkFDQ0VQVF9IRUFERVIiLCAiQUNDRVNTX0NPTlRST0xfQUxMT1dfSEVBREVSU19IRUFERVIiLCAiQUNDRVNTX0NPTlRST0xfQUxMT1dfTUVUSE9EU19IRUFERVIiLCAiQUNDRVNTX0NPTlRST0xfQUxMT1dfT1JJR0lOX0hFQURFUiIsICJBQ0NFU1NfQ09OVFJPTF9SRVFVRVNUX01FVEhPRF9IRUFERVIiLCAiQVVUSE9SSVpBVElPTl9IRUFERVIiLCAiQ0FDSEVfQ09OVFJPTF9IRUFERVIiLCAiQ09OVEVOVF9ESVNQT1NJVElPTl9IRUFERVIiLCAiQ09OVEVOVF9MRU5HVEhfSEVBREVSIiwgIkNPTlRFTlRfVFlQRV9IRUFERVIiLCAiTE9DQVRJT05fSEVBREVSIiwgIlBSQUdNQV9IRUFERVIiLCAiU0VUX0NPT0tJRV9IRUFERVIiLCAiVFJBTlNGRVJfRU5DT0RJTkdfSEVBREVSIiwgIlVTRVJfQUdFTlRfSEVBREVSIiwgIkFSUk9XX0RPV05fS0VZX0NPREUiLCAiQVJST1dfTEVGVF9LRVlfQ09ERSIsICJBUlJPV19SSUdIVF9LRVlfQ09ERSIsICJBUlJPV19VUF9LRVlfQ09ERSIsICJCQUNLU1BBQ0VfS0VZX0NPREUiLCAiREVMRVRFX0tFWV9DT0RFIiwgIkVOVEVSX0tFWV9DT0RFIiwgIkVTQ0FQRV9LRVlfQ09ERSIsICJTSElGVF9LRVlfQ09ERSIsICJUQUJfS0VZX0NPREUiLCAiQkFTRTY0X0VOQ09ESU5HIiwgIlVURjhfRU5DT0RJTkciLCAiVVRGXzhfRU5DT0RJTkciLCAiQVJSQVlfSlNPTl9UWVBFIiwgIkJPT0xFQU5fSlNPTl9UWVBFIiwgIk5VTUJFUl9KU09OX1RZUEUiLCAiT0JKRUNUX0pTT05fVFlQRSIsICJQUklNSVRJVkVfSlNPTl9UWVBFIiwgIlNUUklOR19KU09OX1RZUEUiLCAiQU1QRVJTQU5EX0NIQVJBQ1RFUiIsICJBU1RFUklTS19DSEFSQUNURVIiLCAiQkFDS1NMQVNIX0NIQVJBQ1RFUiIsICJCQUNLU1BBQ0VfQ0hBUkFDVEVSIiwgIkJBQ0tUSUNLX0RFTElNSVRFUiIsICJCQVJfQ0hBUkFDVEVSIiwgIkNBUlJJQUdFX1JFVFVSTl9DSEFSQUNURVIiLCAiQ0xPU0lOR19CUkFDS0VUX0NIQVJBQ1RFUiIsICJDTE9TSU5HX0NVUkxZX0JSQUNLRVRfQ0hBUkFDVEVSIiwgIkNMT1NJTkdfU1FVQVJFX0JSQUNLRVRfQ0hBUkFDVEVSIiwgIkNPTE9OX0NIQVJBQ1RFUiIsICJDT01NQV9DSEFSQUNURVIiLCAiQ1RSTF9DX0NIQVJBQ1RFUiIsICJEQVNIX0NIQVJBQ1RFUiIsICJET0xMQVJfQ0hBUkFDVEVSIiwgIkRPV05fQ0hBUkFDVEVSIiwgIkVTQ0FQRV9DSEFSQUNURVIiLCAiRVRYX0NIQVJBQ1RFUiIsICJFWENMQU1BVElPTl9NQVJLX0NIQVJBQ1RFUiIsICJGT1JXQVJEX1NMQVNIX0NIQVJBQ1RFUiIsICJIQVRfQ0hBUkFDVEVSIiwgIkxFRlRfQ0hBUkFDVEVSIiwgIk5FV19MSU5FX0NIQVJBQ1RFUiIsICJPUEVOSU5HX0JSQUNLRVRfQ0hBUkFDVEVSIiwgIk9QRU5JTkdfQ1VSTFlfQlJBQ0tFVF9DSEFSQUNURVIiLCAiT1BFTklOR19TUVVBUkVfQlJBQ0tFVF9DSEFSQUNURVIiLCAiUEVSSU9EX0NIQVJBQ1RFUiIsICJQTFVTX0NIQVJBQ1RFUiIsICJRVUVTVElPTl9NQVJLX0NIQVJBQ1RFUiIsICJSSUdIVF9DSEFSQUNURVIiLCAiU1BBQ0VfQ0hBUkFDVEVSIiwgIlVQX0NIQVJBQ1RFUiIsICJXSUxEQ0FSRF9DSEFSQUNURVIiLCAiU3RyaW5nIiwgImZyb21DaGFyQ29kZSIsICJCQURfR0FURVdBWV81MDJfU1RBVFVTX0NPREUiLCAiQkFEX1JFUVVFU1RfNDAwX1NUQVRVU19DT0RFIiwgIkNPTkZMSUNUXzQwOV9TVEFUVVNfQ09ERSIsICJDUkVBVEVEXzIwMV9TVEFUVVNfQ09ERSIsICJGT1JCSURERU5fNDAzX1NUQVRVU19DT0RFIiwgIkZPVU5EXzMwMl9TVEFUVVNfQ09ERSIsICJJTlRFUk5BTF9TRVJWRVJfRVJST1JfNTAwX1NUQVRVU19DT0RFIiwgIk1FVEhPRF9OT1RfQUxMT1dFRF80MDVfU1RBVFVTX0NPREUiLCAiTk9UX0FDQ0VQVEFCTEVfNDA2X1NUQVRVU19DT0RFIiwgIk5PVF9GT1VORF80MDRfU1RBVFVTX0NPREUiLCAiTk9fQ09OVEVOVF8yMDRfU1RBVFVTX0NPREUiLCAiT0tfMjAwX1NUQVRVU19DT0RFIiwgIlJFUVVFU1RfVElNRU9VVF80MDhfU1RBVFVTX0NPREUiLCAiU0VFX09USEVSXzMwM19TVEFUVVNfQ09ERSIsICJTRVJWSUNFX1VOQVZBSUxBQkxFXzUwM19TVEFUVVNfQ09ERSIsICJUT09fTUFOWV9SRVFVRVNUU180MjlfU1RBVFVTX0NPREUiLCAiVU5BVVRIT1JJWkVEXzQwMV9TVEFUVVNfQ09ERSIsICJVTlBST0NFU1NBQkxFX0VOVElUWV80MjJfU1RBVFVTX0NPREUiLCAiWkVST18wX1NUQVRVU19DT0RFIiwgIkFQUExJQ0FUSU9OX0pTT05fQ0hBUlNFVF9VVEZfOF9DT05URU5UX1RZUEUiLCAiQVBQTElDQVRJT05fSlNPTl9DT05URU5UX1RZUEUiLCAiQVBQTElDQVRJT05fT0NURVRfU1RSRUFNX0NPTlRFTlRfVFlQRSIsICJBUFBMSUNBVElPTl9YX1dXV19GT1JNX0VOQ09ERURfQ0hBUlNFVF9VVEZfOF9DT05URU5UX1RZUEUiLCAiQVBQTElDQVRJT05fWF9XV1dfRk9STV9FTkNPREVEX0NPTlRFTlRfVFlQRSIsICJJTUFHRV9JQ09OX0NPTlRFTlRfVFlQRSIsICJJTUFHRV9KUEVHX0NPTlRFTlRfVFlQRSIsICJJTUFHRV9QTkdfQ09OVEVOVF9UWVBFIiwgIklNQUdFX1NWR19DT05URU5UX1RZUEUiLCAiVEVYVF9DU1NfQ09OVEVOVF9UWVBFIiwgIlRFWFRfSFRNTF9DSEFSU0VUX1VURl84X0NPTlRFTlRfVFlQRSIsICJURVhUX0hUTUxfQ09OVEVOVF9UWVBFIiwgIlRFWFRfSkFWQVNDUklQVF9DT05URU5UX1RZUEUiLCAiVEVYVF9QTEFJTl9DSEFSU0VUX1VURl84X0NPTlRFTlRfVFlQRSIsICJURVhUX1BMQUlOX0NPTlRFTlRfVFlQRSIsICJCQURfR0FURVdBWV81MDJfU1RBVFVTX01FU1NBR0UiLCAiQkFEX1JFUVVFU1RfNDAwX1NUQVRVU19NRVNTQUdFIiwgIkNPTkZMSUNUXzQwOV9TVEFUVVNfTUVTU0FHRSIsICJDUkVBVEVEXzIwMV9TVEFUVVNfTUVTU0FHRSIsICJGT1JCSURERU5fNDAzX1NUQVRVU19NRVNTQUdFIiwgIkZPVU5EXzMwMl9TVEFUVVNfTUVTU0FHRSIsICJJTlRFUk5BTF9TRVJWRVJfRVJST1JfNTAwX1NUQVRVU19NRVNTQUdFIiwgIk1FVEhPRF9OT1RfQUxMT1dFRF80MDVfU1RBVFVTX01FU1NBR0UiLCAiTk9UX0FDQ0VQVEFCTEVfNDA2X1NUQVRVU19NRVNTQUdFIiwgIk5PVF9GT1VORF80MDRfU1RBVFVTX01FU1NBR0UiLCAiTk9fQ09OVEVOVF8yMDRfU1RBVFVTX01FU1NBR0UiLCAiT0tfMjAwX1NUQVRVU19NRVNTQUdFIiwgIlJFUVVFU1RfVElNRU9VVF80MDhfU1RBVFVTX01FU1NBR0UiLCAiU0VFX09USEVSXzMwM19TVEFUVVNfTUVTU0FHRSIsICJTRVJWSUNFX1VOQVZBSUxBQkxFXzUwM19TVEFUVVNfTUVTU0FHRSIsICJUT09fTUFOWV9SRVFVRVNUU180MjlfU1RBVFVTX01FU1NBR0UiLCAiVU5BVVRIT1JJWkVEXzQwMV9TVEFUVVNfTUVTU0FHRSIsICJVTlBST0NFU1NBQkxFX0VOVElUWV80MjJfU1RBVFVTX01FU1NBR0UiLCAiWkVST18wX1NUQVRVU19NRVNTQUdFIiwgInJlcXVpcmVfY29uc3RhbnRzIiwgIkNMT1NFIiwgIkRBVEEiLCAiREVGQVVMVCIsICJFTVBUWV9TVFJJTkciLCAiRU5EIiwgIkVOVklST05NRU5UIiwgIkVSUk9SIiwgIkZVTkNUSU9OIiwgIk9CSkVDVF9PQkpFQ1QiLCAiUEFDS0FHRV9KU09OIiwgIlNUUklORyIsICJaRVJPIiwgImF1Z21lbnQiLCAiYmFjayIsICJiYWNrd2FyZHNFdmVyeSIsICJiYWNrd2FyZHNGaW5kIiwgImJhY2t3YXJkc0ZpbmRJbmRleCIsICJiYWNrd2FyZHNGb3JFYWNoIiwgImJhY2t3YXJkc1JlZHVjZSIsICJiYWNrd2FyZHNTb21lIiwgImNsZWFyIiwgImNsb25lIiwgImNvbWJpbmUiLCAiY29tcGFyZSIsICJjb21wcmVzcyIsICJjb25jYXQiLCAiY29weSIsICJjb3JyZWxhdGUiLCAiZWFjaCIsICJlaWdodGgiLCAiZWlnaHRoTGFzdCIsICJleHRyYWN0IiwgImZpZnRoIiwgImZpZnRoTGFzdCIsICJmaWx0ZXIiLCAiZmluZCIsICJmaXJzdCIsICJmaXJzdExhc3QiLCAiZm9yd2FyZHNFdmVyeSIsICJmb3J3YXJkc0ZpbmQiLCAiZm9yd2FyZHNGaW5kSW5kZXgiLCAiZm9yd2FyZHNGb3JFYWNoIiwgImZvcndhcmRzUmVkdWNlIiwgImZvcndhcmRzU29tZSIsICJmb3VydGgiLCAiZm91cnRoTGFzdCIsICJmcm9udCIsICJoZWFkIiwgImludGVyc2VjdGlvbiIsICJsYXN0IiwgImxlZnREaWZmZXJlbmNlIiwgIm1hdGNoIiwgIm1lcmdlIiwgIm5pbnRoIiwgIm5pbnRoTGFzdCIsICJvbmUiLCAicGF0Y2giLCAicHJ1bmUiLCAicHVzaCIsICJyZXBsYWNlIiwgInJlc29sdmUiLCAicmV2ZXJzZSIsICJyaWdodERpZmZlcmVuY2UiLCAic2Vjb25kIiwgInNlY29uZExhc3QiLCAic2VwYXJhdGUiLCAic2V2ZW50aCIsICJzZXZlbnRoTGFzdCIsICJzaXh0aCIsICJzaXh0aExhc3QiLCAic3BsaWNlIiwgInRhaWwiLCAidGVudGgiLCAidGhpcmQiLCAidGhpcmRMYXN0IiwgInVuaW9uIiwgInVuc2hpZnQiLCAiemlwIiwgImFycmF5IiwgImxlbmd0aCIsICJzbGljZSIsICJhcnJheUEiLCAiYXJyYXlCIiwgIkFycmF5IiwgInByb3RvdHlwZSIsICJhcHBseSIsICJlbGVtZW50T3JBcnJheTIiLCAiaXNBcnJheSIsICJzdGFydCIsICJkZWxldGVDb3VudCIsICJJbmZpbml0eSIsICJjYWxsIiwgImNhbGxiYWNrIiwgImRlbGV0ZWRFbGVtZW50cyIsICJhcnJheUxlbmd0aCIsICJpbmRleCIsICJlbGVtZW50IiwgInBhc3NlZCIsICJkZWxldGVkRWxlbWVudCIsICJwb3AiLCAidW5kZWZpbmVkIiwgInNvbWUiLCAiaW5kZXhCIiwgImVsZW1lbnRCIiwgImluZGV4QSIsICJlbGVtZW50QSIsICJmb3VuZCIsICJlbGVtZW50cyIsICJhcnJheUFMZW5ndGgiLCAibWFwIiwgIm1hdGNoZXMiLCAiYXJyYXlCTGVuZ3RoIiwgImV2ZXJ5IiwgImNvbXBhcmVzIiwgImNvcnJlbGF0ZXMiLCAicmVzb2x2ZWQiLCAiZm9yRWFjaCIsICJhcnJheUJJbmNsdWRlc0VsZW1lbnRBIiwgImluY2x1ZGVzIiwgImNvbWJpbmVkQXJyYXkiLCAiY29tYmluZWRBcnJheUxlbmd0aCIsICJjb21iaW5lZEVsZW1lbnQiLCAiYXJyYXlJbmRleCIsICJpbml0aWFsVmFsdWUiLCAidmFsdWUiLCAiYm90dG9tbW9zdE5hbWVGcm9tUGF0aCIsICJjb21iaW5lUGF0aHMiLCAiY29uY2F0ZW5hdGVQYXRocyIsICJpc1BhdGhBYnNvbHV0ZVBhdGgiLCAiaXNQYXRoTmFtZSIsICJpc1BhdGhSZWxhdGl2ZVBhdGgiLCAiaXNQYXRoVG9wbW9zdE5hbWUiLCAiaXNUb3Btb3N0TmFtZUluQWJzb2x1dGVQYXRoIiwgInBhdGhXaXRob3V0Qm90dG9tbW9zdE5hbWVGcm9tUGF0aCIsICJwYXRoV2l0aG91dFRvcG1vc3REaXJlY3RvcnlOYW1lRnJvbVBhdGgiLCAidG9wbW9zdERpcmVjdG9yeU5hbWVGcm9tUGF0aCIsICJ0b3Btb3N0RGlyZWN0b3J5UGF0aEZyb21QYXRoIiwgInBhdGgiLCAicmVwbGFjZSIsICJFTVBUWV9TVFJJTkciLCAicGF0aE5hbWUiLCAidGVzdCIsICJwYXRoQWJzb2x1dGVQYXRoIiwgInBhdGhUb3Btb3N0TmFtZSIsICJwYXRoUmVsYXRpdmVQYXRoIiwgInRvcG1vc3ROYW1lIiwgImFic29sdXRlUGF0aCIsICJyZWdFeHAiLCAiUmVnRXhwIiwgInRvcG1vc3ROYW1lSW5BYnNvbHV0ZVBhdGgiLCAicmVsYXRpdmVQYXRoIiwgImNvbWJpbmVkUGF0aCIsICJwYXRoTmFtZXMiLCAic3BsaXQiLCAicmVsYXRpdmVQYXRoTmFtZXMiLCAibGFzdFBhdGhOYW1lIiwgImZpcnN0UmVsYXRpdmVQYXRoTmFtZSIsICJmaXJzdCIsICJzaGlmdCIsICJsYXN0IiwgInVuZGVmaW5lZCIsICJwb3AiLCAiY29tYmluZWRQYXRoTmFtZXMiLCAiY29uY2F0IiwgImpvaW4iLCAicmVtYWluaW5nQXJndW1lbnRzIiwgImNvbmNhdGVuYXRlZFBhdGgiLCAicmVtYWluaW5nQUFyZ3VtZW50c0xlbmd0aCIsICJsZW5ndGgiLCAiYm90dG9tbW9zdE5hbWUiLCAibWF0Y2hlcyIsICJtYXRjaCIsICJzZWNvbmRNYXRjaCIsICJzZWNvbmQiLCAidG9wbW9zdERpcmVjdG9yeVBhdGgiLCAidG9wbW9zdERpcmVjdG9yeU5hbWUiLCAicGF0aFdpdGhvdXRCb3R0b21tb3N0TmFtZSIsICJwYXRoV2l0aG91dFRvcG1vc3REaXJlY3RvcnlOYW1lIiwgImlzQXJyYXkiLCAiaXNCb29sZWFuIiwgImlzTnVsbCIsICJpc051bWJlciIsICJpc09iamVjdCIsICJpc1ByaW1pdGl2ZSIsICJpc1N0cmluZyIsICJ0eXBlT2YiLCAianNvbiIsICJ0eXBlIiwgImFycmF5IiwgIm9iamVjdCIsICJwcmltaXRpdmUiLCAiQVJSQVlfSlNPTl9UWVBFIiwgIk9CSkVDVF9KU09OX1RZUEUiLCAiUFJJTUlUSVZFX0pTT05fVFlQRSIsICJfbnVsbCIsICJBcnJheSIsICJPYmplY3QiLCAicHJvdG90eXBlIiwgInRvU3RyaW5nIiwgImNhbGwiLCAiT0JKRUNUX09CSkVDVCIsICJzdHJpbmciLCAiU1RSSU5HX0pTT05fVFlQRSIsICJudW1iZXIiLCAiTlVNQkVSX0pTT05fVFlQRSIsICJib29sZWFuIiwgIkJPT0xFQU5fSlNPTl9UWVBFIiwgImhvc3RuYW1lRnJvbUhvc3QiLCAib3ZlcndyaXRlIiwgInBvcnRGcm9tSG9zdCIsICJxdWVyeVN0cmluZ0Zyb21RdWVyeSIsICJzZWN1cmVGcm9tSG9zdCIsICJ1bmRlcndyaXRlIiwgInVybEZyb21Ib3N0VVJJQW5kUXVlcnkiLCAiaGVhZGVycyIsICJuYW1lIiwgInZhbHVlIiwgImxvd2VyQ2FzZU5hbWUiLCAidG9Mb3dlckNhc2UiLCAiZXhpc3RpbmdOYW1lcyIsICJPYmplY3QiLCAiZ2V0T3duUHJvcGVydHlOYW1lcyIsICJleGlzdGluZ05hbWUiLCAiZmluZCIsICJleGlzdGluZ0xvd2VyQ2FzZU5hbWUiLCAiaG9zdCIsICJwb3J0IiwgIm1hdGNoZXMiLCAibWF0Y2giLCAic2Vjb25kTWF0Y2giLCAic2Vjb25kIiwgImluZGV4IiwgImluZGV4T2YiLCAiQ09MT05fQ0hBUkFDVEVSIiwgInNlY3VyZSIsICJzdGFydCIsICJwb3J0U3RyaW5nIiwgInN1YnN0cmluZyIsICJOdW1iZXIiLCAidGVzdCIsICJob3N0bmFtZSIsICJxdWVyeSIsICJuYW1lcyIsICJrZXlzIiwgIm5hbWVzTGVuZ3RoIiwgImxlbmd0aCIsICJsYXN0SW5kZXgiLCAicXVlcnlTdHJpbmciLCAicmVkdWNlIiwgImVuY29kZWROYW1lIiwgImVuY29kZVVSSUNvbXBvbmVudCIsICJlbmNvZGVkVmFsdWUiLCAiYW1wZXJzYW5kT3JOb3RoaW5nIiwgIkFNUEVSU0FORF9DSEFSQUNURVIiLCAiRU1QVFlfU1RSSU5HIiwgInVyaSIsICJ1cmwiLCAiaW5kZXhPZiIsICJpc1N0cmluZ1VwcGVyQ2FzZSIsICJzdHJjbXAiLCAic3RybGVuIiwgInN1YnN0cmluZyIsICJzdHJpbmciLCAibGVuZ3RoIiwgIl8iLCAic3RyaW5nQSIsICJzdHJpbmdCIiwgImRpZmZlcmVuY2UiLCAibmFpdmVJbmRleEEiLCAibmFpdmVJbmRleEIiLCAic3RyaW5nQU5haXZlTGVuZ3RoIiwgInN0cmluZ0JOYWl2ZUxlbmd0aCIsICJjb2RlUG9pbnRBIiwgImNvZGVQb2ludEF0IiwgImNvZGVQb2ludEIiLCAic2VhcmNoU3RyaW5nIiwgImluZGV4IiwgInNlYXJjaFN0cmluZ0xlbmd0aCIsICJvdXRlck5haXZlSW5kZXgiLCAiaW5uZXJOYWl2ZUluZGV4IiwgImNoYXJDb2RlIiwgImNoYXJDb2RlQXQiLCAic3RhcnQiLCAiZW5kIiwgIkluZmluaXR5IiwgInN0cmluZ05haXZlTGVuZ3RoIiwgIm5haXZlSW5kZXgiLCAibmFpdmVTdGFydCIsICJuYWl2ZUVuZCIsICJ1cHBlckNhc2VTdHJpbmciLCAidG9VcHBlckNhc2UiLCAic3RyaW5nVXBwZXJDYXNlIiwgIm1pZ3JhdGUiLCAianNvbiIsICJtaWdyYXRpb25NYXAiLCAibGF0ZXN0VmVyc2lvbiIsICJ2ZXJzaW9uIiwgIm1pZ3JhdGVGdW5jdGlvbiIsICJiYWNrd2FyZHNGb3JFYWNoIiwgImV2ZW50dWFsbHkiLCAiZm9yRWFjaCIsICJmb3J3YXJkc0ZvckVhY2giLCAicmVwZWF0ZWRseSIsICJzZXF1ZW5jZSIsICJ3aGlsc3QiLCAib3BlcmF0aW9uIiwgImRvbmUiLCAiY29udGV4dCIsICJuZXh0IiwgImluZGV4IiwgImFycmF5IiwgImxlbmd0aCIsICJlbGVtZW50IiwgIm9wZXJhdGlvbnMiLCAiY291bnQiLCAidGVybWluYXRlIiwgImdldCIsICJwb3N0IiwgInJlcXVlc3QiLCAiaG9zdCIsICJ1cmkiLCAicXVlcnkiLCAiaGVhZGVycyIsICJyZXNwb25zZVR5cGUiLCAiY2FsbGJhY2siLCAiRlVOQ1RJT04iLCAiU1RSSU5HIiwgIm1ldGhvZCIsICJHRVRfTUVUSE9EIiwgImFjY2VwdCIsICJBUFBMSUNBVElPTl9KU09OX0NPTlRFTlRfVFlQRSIsICJjb250ZW50IiwgInVuZGVyd3JpdGVBY2NlcHRIZWFkZXIiLCAiUE9TVF9NRVRIT0QiLCAiY29udGVudFR5cGUiLCAidW5kZXJ3cml0ZUNvbnRlbnRUeXBlSGVhZGVyIiwgInVybCIsICJ1cmxGcm9tSG9zdFVSSUFuZFF1ZXJ5IiwgIkFDQ0VQVF9IRUFERVIiLCAiQ09OVEVOVF9UWVBFX0hFQURFUiIsICJ4bWxIdHRwUmVxdWVzdCIsICJYTUxIdHRwUmVxdWVzdCIsICJqc29uIiwgImpzb25TdHJpbmciLCAiSlNPTiIsICJzdHJpbmdpZnkiLCAiT2JqZWN0IiwgImFzc2lnbiIsICJvbnJlYWR5c3RhdGVjaGFuZ2UiLCAicmVhZHlTdGF0ZSIsICJzdGF0dXMiLCAicmVzcG9uc2UiLCAic3RhdHVzQ29kZSIsICJwYXJzZSIsICJlcnJvciIsICJvcGVuIiwgInNldFJlcXVlc3RIZWFkZXIiLCAic2VuZCIsICJuYW1lIiwgInZhbHVlIiwgInVuZGVyd3JpdGUiLCAiY29udGVudFRZcGUiLCAiYWpheFV0aWxpdGllcyIsICJhcnJheVV0aWxpdGllcyIsICJhc3luY2hyb25vdXNVdGlsaXRpZXMiLCAiY2hhcmFjdGVycyIsICJjb250ZW50VHlwZXMiLCAiZW5jb2RpbmdzIiwgImhlYWRlcnMiLCAiaHR0cFV0aWxpdGllcyIsICJqc29uVHlwZXMiLCAianNvblV0aWxpdGllcyIsICJrZXlDb2RlcyIsICJsZXZlbHMiLCAibWV0aG9kcyIsICJwYXRoVXRpbGl0aWVzIiwgInN0YXR1c0NvZGVzIiwgInN0YXR1c01lc3NhZ2VzIiwgInN0cmluZ1V0aWxpdGllcyIsICJ2ZXJzaW9uVXRpbGl0aWVzIiwgInJlcXVpcmVfYXJyYXkiLCAiYWRkIiwgImZpcnN0IiwgImZsYXR0ZW4iLCAiZm91cnRoIiwgImd1YXJhbnRlZSIsICJwZXJtdXRlIiwgInB1c2giLCAic2Vjb25kIiwgInNlcGFyYXRlIiwgInRoaXJkIiwgImFycmF5VXRpbGl0aWVzIiwgImFycmF5QSIsICJhcnJheUIiLCAibGVuZ3RoIiwgImluZGV4IiwgImVsZW1lbnRCIiwgImFycmF5IiwgInBsYWNlcyIsICJjdXQiLCAibGVhZGluZ0VsZW1lbnRzIiwgInNsaWNlIiwgInRyYWlsaW5nRWxlbWVudHMiLCAiYXJyYXlzIiwgInJlZHVjZSIsICJlbGVtZW50cyIsICJjb25jYXQiLCAiYXJyYXlPckVsZW1lbnQiLCAiQXJyYXkiLCAiaXNBcnJheSIsICJFbGVtZW50IiwgImdldFByb3BlcnRpZXMiLCAicHJvcGVydGllcyIsICJnZXRDaGlsZEVsZW1lbnRzIiwgImNoaWxkRWxlbWVudHMiLCAic2V0UHJvcGVydGllcyIsICJzZXRDaGlsZEVsZW1lbnRzIiwgImZyb21Qcm9wZXJ0aWVzIiwgIkNsYXNzIiwgInJlbWFpbmluZ0FyZ3VtZW50cyIsICJlbGVtZW50IiwgIkZVTkNUSU9OIiwgImd1YXJhbnRlZSIsICJhZGQyIiwgImFkZDMiLCAiYWRkNCIsICJjcm9zczMiLCAiZGl2aWRlMiIsICJkaXZpZGUzIiwgImRpdmlkZTQiLCAiZG90MiIsICJkb3QzIiwgImRvdDQiLCAibGVuZ3RoMiIsICJsZW5ndGgzIiwgImxlbmd0aDQiLCAibWVhbjIiLCAibWVhbjMiLCAibWVhbjQiLCAibXVsdGlwbHkyIiwgIm11bHRpcGx5MyIsICJtdWx0aXBseTQiLCAibm9ybWFsaXNlMiIsICJub3JtYWxpc2UzIiwgIm5vcm1hbGlzZTQiLCAicmVmbGVjdDIiLCAicmVmbGVjdDMiLCAicmVmbGVjdDQiLCAic2NhbGUyIiwgInNjYWxlMyIsICJzY2FsZTQiLCAic3VidHJhY3QyIiwgInN1YnRyYWN0MyIsICJzdWJ0cmFjdDQiLCAic3VtMiIsICJzdW0zIiwgInN1bTQiLCAidHJhbnNmb3JtMiIsICJ0cmFuc2Zvcm0zIiwgInRyYW5zZm9ybTQiLCAidHJ1bmNhdGU0IiwgInplcm8yIiwgInplcm8zIiwgInplcm80IiwgInZlY3RvciIsICJ4IiwgInkiLCAiTWF0aCIsICJzcXJ0IiwgInoiLCAidyIsICJ2ZWN0b3JBIiwgInZlY3RvckIiLCAiYTAiLCAiYTEiLCAiYjAiLCAiYjEiLCAiYTIiLCAiYjIiLCAiYTMiLCAiYjMiLCAibGVuZ3RoIiwgIngwIiwgInkwIiwgIngxIiwgInkxIiwgInowIiwgInoxIiwgIncwIiwgIncxIiwgImRpdmlzb3IiLCAic2NhbGFyIiwgIm1hdHJpeCIsICJtMCIsICJtMSIsICJtMiIsICJtMyIsICJtNCIsICJtNSIsICJtNiIsICJtNyIsICJtOCIsICJtOSIsICJtMTAiLCAibTExIiwgIm0xMiIsICJtMTMiLCAibTE0IiwgIm0xNSIsICJ2ZWN0b3JzIiwgInplcm8iLCAic3VtIiwgInJlZHVjZSIsICJtZWFuIiwgIkVkZ2UiLCAicG9zaXRpb24iLCAiZXh0ZW50IiwgImdldFBvc2l0aW9uIiwgImdldEV4dGVudCIsICJjbG9uZSIsICJzbGljZSIsICJlZGdlIiwgImZyb21TdGFydFZlcnRleEFuZEVuZFZlcnRleCIsICJDbGFzcyIsICJzdGFydFZlcnRleCIsICJlbmRWZXJ0ZXgiLCAidW5kZWZpbmVkIiwgInN0YXJ0UG9zaXRpb24iLCAiZW5kUG9zaXRpb24iLCAic3VidHJhY3QzIiwgImNhbGN1bGF0ZU1pZFBvaW50UG9zaXRpb24iLCAiaXNNaWRQb2ludFBvc2l0aW9uVG9PbmVTaWRlT2ZNYXNraW5nRWRnZXMiLCAicHJvamVjdE1pZFBvaW50UG9zaXRpb25PbnRvWFlQbGFuZSIsICJ2ZXJ0aWNlcyIsICJtaWRQb2ludFBvc2l0aW9uIiwgInJlZHVjZSIsICJ2ZXJ0ZXgiLCAidmVydGV4UG9zaXRpb24iLCAiZ2V0UG9zaXRpb24iLCAic2NhbGVkVmVydGV4UG9zaXRpb24iLCAic2NhbGUzIiwgImFkZDMiLCAic2xpY2UiLCAibWFza2luZ0VkZ2VzIiwgIm1pZFBvaW50UG9zaXRpb25Ub1RoZUxlZnRPZk1hc2tpbmdFZGdlcyIsICJpc01pZFBvaW50UG9zaXRpb25Ub1RoZUxlZnRPZk1hc2tpbmdFZGdlcyIsICJtaWRQb2ludFBvc2l0aW9uVG9UaGVSaWdodE9mTWFza2luZ0VkZ2VzIiwgImlzTWlkUG9pbnRQb3NpdGlvblRvVGhlUmlnaHRPZk1hc2tpbmdFZGdlcyIsICJtaWRQb2ludFBvc2l0aW9uVG9PbmVTaWRlT2ZNYXNraW5nRWRnZXMiLCAibWFza2luZ0VkZ2UiLCAibWlkUG9pbnRQb3NpdGlvblRvVGhlTGVmdE9mTWFza2luZ0VkZ2UiLCAiaXNNaWRQb2ludFBvc2l0aW9uVG9UaGVMZWZ0IiwgIm1pZFBvaW50UG9zaXRpb25Ub1RoZVJpZ2h0T2ZNYXNraW5nRWRnZSIsICJpc01pZFBvaW50UG9zaXRpb25Ub1RoZVJpZ2h0IiwgIk1hc2tpbmdFZGdlIiwgIkVkZ2UiLCAiaXNNaWRQb2ludFBvc2l0aW9uVG9UaGVMZWZ0IiwgIm1pZFBvaW50UG9zaXRpb24iLCAicHJvamVjdE1pZFBvaW50UG9zaXRpb25PbnRvWFlQbGFuZSIsICJleHRlbnQiLCAiZ2V0RXh0ZW50IiwgInBvc2l0aW9uIiwgImdldFBvc2l0aW9uIiwgIm1pZFBvaW50UmVsYXRpdmVQb3NpdGlvbiIsICJzdWJ0cmFjdDMiLCAiY3Jvc3NQcm9kdWN0Q29tcG9uZW50cyIsICJjcm9zczMiLCAidGhpcmRDcm9zc1Byb2R1Y3RDb21wb25lbnQiLCAidGhpcmQiLCAibWlkUG9pbnRQb3NpdGlvblRvVGhlTGVmdCIsICJpc01pZFBvaW50UG9zaXRpb25Ub1RoZVJpZ2h0IiwgIm1pZFBvaW50UG9zaXRpb25Ub1RoZVJpZ2h0IiwgImZyb21TdGFydFZlcnRleEFuZEVuZFZlcnRleCIsICJzdGFydFZlcnRleCIsICJlbmRWZXJ0ZXgiLCAiREVGQVVMVF9CQUNLR1JPVU5EX0NPTE9VUiIsICJERUZBVUxUX0RFUFRIIiwgIkRFRkFVTFRfRklFTERfT0ZfVklFVyIsICJERUZBVUxUX0lOSVRJQUxfQU5HTEVTIiwgIkRFRkFVTFRfSU5JVElBTF9ESVNUQU5DRSIsICJERUZBVUxUX0lOSVRJQUxfT0ZGU0VUUyIsICJERUZBVUxUX0lOSVRJQUxfUE9TSVRJT04iLCAiREVGQVVMVF9NQVJHSU5fT0ZfRVJST1IiLCAiREVGQVVMVF9NT1VTRV9TRU5TSVRJVklUWSIsICJERUZBVUxUX01PVVNFX1dIRUVMX1NFTlNJVElWSVRZIiwgIkRFRkFVTFRfUEVSU0lTVCIsICJERUZBVUxUX1pfRkFSIiwgIkRFRkFVTFRfWl9ORUFSIiwgInplcm8yIiwgInplcm8zIiwgImlzQXBwcm94aW1hdGVseUVxdWFsVG9PbmUiLCAiaXNBcHByb3hpbWF0ZWx5RXF1YWxUb1plcm8iLCAidmFsdWUiLCAibWFyZ2luT2ZFcnJvciIsICJERUZBVUxUX01BUkdJTl9PRl9FUlJPUiIsICJpc0FwcHJveGltYXRlbHlFcXVhbFRvIiwgInZhbHVlQSIsICJ2YWx1ZUIiLCAiZGlmZmVyZW5jZSIsICJhYnNvbHV0ZURpZmZlcmVuY2UiLCAiTWF0aCIsICJhYnMiLCAiYXBwcm94aW1hdGVseUVxdWFsIiwgImNhbGN1bGF0ZUhhbGZBbmdsZUNvc2luZSIsICJjYWxjdWxhdGVIYWxmQW5nbGVTaW5lIiwgImFuZ2xlQ29zaW5lIiwgIk1hdGgiLCAic3FydCIsICJjYWxjdWxhdGVBcmJpdHJhcnlSb3RhdGlvblF1YXRlcm5pb24iLCAiY2FsY3VsYXRlQmFja3dhcmRzUm90YXRpb25RdWF0ZXJuaW9uIiwgImNhbGN1bGF0ZUZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uIiwgImNhbGN1bGF0ZUludmVyc2VSb3RhdGlvblF1YXRlcm5pb24iLCAiY2FsY3VsYXRlUm90YXRpb25BYm91dFpBeGlzUXVhdGVybmlvbiIsICJyb3RhdGVJbWFnaW5hcnlRdWF0ZXJuaW9uIiwgImltYWdpbmFyeVF1YXRlcm5pb24iLCAicm90YXRpb25RdWF0ZXJuaW9uIiwgImludmVyc2VSb3RhdGlvblF1YXRlcm5pb24iLCAiaGFtaWx0b25Qcm9kdWN0IiwgInJvdGF0aW9uUXVhdGVybmlvbkNvbXBvbmVudHMiLCAiZmlyc3RSb3RhdGlvblF1YXRlcm5pb25Db21wb25lbnQiLCAiZmlyc3QiLCAic2Vjb25kUm90YXRpb25RdWF0ZXJuaW9uQ29tcG9uZW50IiwgInNlY29uZCIsICJ0aGlyZFJvdGF0aW9uUXVhdGVybmlvbkNvbXBvbmVudCIsICJ0aGlyZCIsICJmb3VydGhSb3RhdGlvblF1YXRlcm5pb25Db21wb25lbnQiLCAiZm91cnRoIiwgImZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uIiwgImJhY2t3YXJkc1JvdGF0aW9uUXVhdGVybmlvbiIsICJub3JtYWwiLCAiZXh0ZW50IiwgImdldEV4dGVudCIsICJ1bml0Tm9ybWFsIiwgInpBeGlzIiwgImRvdFByb2R1Y3RPZlVuaXROb3JtYWxBbmRaQXhpcyIsICJkb3QzIiwgImNyb3NzUHJvZHVjdE9mVW5pdE5vcm1hbEFuZFpBeGlzIiwgImNyb3NzMyIsICJhbmdsZU9mUm90YXRpb25Db3NpbmUiLCAiYW5nbGVPZlJvdGF0aW9uQ29zaW5lQWJzb2x1dGVWYWx1ZSIsICJNYXRoIiwgImFicyIsICJhbmdsZU9mUm90YXRpb25Db3NpbmVBYnNvbHV0ZVZhbHVlQXBwcm94aW1hdGVseUVxdWFsVG9PbmUiLCAiaXNBcHByb3hpbWF0ZWx5RXF1YWxUb09uZSIsICJheGlzT2ZSb3RhdGlvbiIsICJ1bml0QXhpc09mUm90YXRpb24iLCAibm9ybWFsaXNlMyIsICJoYWxmQW5nbGVPZlJvdGF0aW9uQ29zaW5lIiwgImNhbGN1bGF0ZUhhbGZBbmdsZUNvc2luZSIsICJoYWxmQW5nbGVPZlJvdGF0aW9uU2luZSIsICJjYWxjdWxhdGVIYWxmQW5nbGVTaW5lIiwgInVuaXRBeGlzT2ZSb3RhdGlvbkNvbXBvbmVudHMiLCAiZmlyc3RBeGlzT2ZSb3RhdGlvbkNvbXBvbmVudCIsICJzZWNvbmRBeGlzT2ZSb3RhdGlvbkNvbXBvbmVudCIsICJ0aGlyZEF4aXNPZlJvdGF0aW9uQ29tcG9uZW50IiwgImFyYml0cmFyeVJvdGF0aW9uUXVhdGVybmlvbiIsICJtYXNraW5nRWRnZSIsICJtYXNraW5nRWRnZUV4dGVudCIsICJ1bml0TWFza2luZ0VkZ2VFeHRlbnQiLCAidW5pdE1hc2tpbmdFZGdlRXh0ZW50Q29tcG9uZW50cyIsICJmaXJzdFVuaXRNYXNraW5nRWRnZUV4dGVudENvbXBvbmVudCIsICJzZWNvbmRVbml0TWFza2luZ0VkZ2VFeHRlbnRDb21wb25lbnQiLCAiYW5nbGVPZlJvdGF0aW9uU2luZSIsICJyb3RhdGlvbkFib3V0WkF4aXNRdWF0ZXJuaW9uIiwgInF1YXRlcm5pb25BIiwgInF1YXRlcm5pb25CIiwgImExIiwgImIxIiwgImMxIiwgImQxIiwgImEyIiwgImIyIiwgImMyIiwgImQyIiwgImEiLCAiYiIsICJjIiwgImQiLCAicXVhdGVybmlvbiIsICJyb3RhdGVQb3NpdGlvbiIsICJwb3NpdGlvbiIsICJyb3RhdGlvblF1YXRlcm5pb24iLCAiaW1hZ2luYXJ5UXVhdGVybmlvbiIsICJpbWFnaW5hcnlRdWF0ZXJuaW9uRnJvbVBvc2l0aW9uIiwgImludmVyc2VSb3RhdGlvblF1YXRlcm5pb24iLCAiY2FsY3VsYXRlSW52ZXJzZVJvdGF0aW9uUXVhdGVybmlvbiIsICJyb3RhdGVkSW1hZ2luYXJ5UXVhdGVybmlvbiIsICJyb3RhdGVJbWFnaW5hcnlRdWF0ZXJuaW9uIiwgInBvc2l0aW9uRnJvbUltYWdpbmFyeVF1YXRlcm5pb24iLCAic2xpY2UiLCAiY2FsY3VsYXRlSW50ZXJtZWRpYXRlVmVydGV4UG9zaXRpb24iLCAiY2FsY3VsYXRlSW50ZXJzZWN0aW9uIiwgImNhbGN1bGF0ZU5vbk51bGxJbnRlcnNlY3Rpb25JbmRleCIsICJjYWxjdWxhdGVOb25OdWxsSW50ZXJzZWN0aW9ucyIsICJjYWxjdWxhdGVOdWxsSW50ZXJzZWN0aW9uSW5kZXgiLCAiZWRnZSIsICJmaXJzdFBvc2l0aW9uQ29tcG9uZW50IiwgImludGVyc2VjdGlvbiIsICJlZGdlTm9uUGFyYWxsZWwiLCAiaXNFZGdlTm9uUGFyYWxsZWwiLCAiZWRnZUludGVyc2VjdGlvbiIsICJjYWxjdWxhdGVFZGdlSW50ZXJzZWN0aW9uIiwgImVkZ2VJbnRlcnNlY3Rpb25Ob25Ucml2aWFsIiwgImludGVyc2VjdGlvbnMiLCAibm9uTnVsbEludGVyc2VjdGlvbnMiLCAicmVkdWNlIiwgIm5vbk51bGxJbnRlcnNlY3Rpb24iLCAicHVzaCIsICJudWxsSW50ZXJzZWN0aW9uSW5kZXgiLCAiaW5kZXgiLCAic3RhcnRWZXJ0ZXhQb3NpdGlvbiIsICJlbmRWZXJ0ZXhQb3NpdGlvbiIsICJleHRlbnQiLCAic3VidHJhY3QzIiwgIm9mZnNldCIsICJzY2FsZTMiLCAiaW50ZXJtZWRpYXRlVmVydGV4UG9zaXRpb24iLCAiYWRkMyIsICJlZGdlRXh0ZW50IiwgImdldEV4dGVudCIsICJlZGdlRXh0ZW50Q29tcG9uZW50cyIsICJmaXJzdEVkZ2VFeHRlbnRDb21wb25lbnQiLCAiZmlyc3QiLCAic2Vjb25kRWRnZUV4dGVudENvbXBvbmVudCIsICJzZWNvbmQiLCAiZWRnZUFuZ2xlVGFuZ2VudCIsICJlZGdlQW5nbGVUYW5nZW50QXBwcm94aW1hdGVseUVxdWFsVG9aZXJvIiwgImlzQXBwcm94aW1hdGVseUVxdWFsVG9aZXJvIiwgImVkZ2VQYXJhbGxlbCIsICJlZGdlUG9zaXRpb24iLCAiZ2V0UG9zaXRpb24iLCAiZWRnZVBvc2l0aW9uQ29tcG9uZW50cyIsICJmaXJzdEVkZ2VQb3NpdGlvbkNvbXBvbmVudCIsICJWZXJ0aWNhbExpbmUiLCAiZmlyc3RQb3NpdGlvbkNvbXBvbmVudCIsICJmb3J3YXJkc1JvdGF0aW9uUXVhdGVybmlvbiIsICJiYWNrd2FyZHNSb3RhdGlvblF1YXRlcm5pb24iLCAiZ2V0Rmlyc3RQb3NpdGlvbkNvbXBvbmVudCIsICJnZXRGb3J3YXJkc1JvdGF0aW9uUXVhdGVybmlvbiIsICJnZXRCYWNrd2FyZHNSb3RhdGlvblF1YXRlcm5pb24iLCAic3BsaXRGYWNldCIsICJmYWNldCIsICJzbWFsbGVyRmFjZXRzIiwgIm1hcmdpbk9mRXJyb3IiLCAiZWRnZXMiLCAiZ2V0RWRnZXMiLCAiaW50ZXJzZWN0aW9ucyIsICJtYXAiLCAiZWRnZSIsICJpbnRlcnNlY3Rpb24iLCAiY2FsY3VsYXRlSW50ZXJzZWN0aW9uIiwgInNwbGl0V2l0aEludGVyc2VjdGlvbnMiLCAic3BsaXRGYWNldHMiLCAiZmFjZXRzIiwgImZvckVhY2giLCAicm90YXRlIiwgInNtYWxsZXJGYWNldCIsICJmcm9tTWFza2luZ0VkZ2UiLCAibWFza2luZ0VkZ2UiLCAibWFza2luZ0VkZ2VQb3NpdGlvbiIsICJnZXRQb3NpdGlvbiIsICJyb3RhdGlvbkFib3V0WkF4aXNRdWF0ZXJuaW9uIiwgImNhbGN1bGF0ZVJvdGF0aW9uQWJvdXRaQXhpc1F1YXRlcm5pb24iLCAicm90YXRpb25RdWF0ZXJuaW9uIiwgImNhbGN1bGF0ZUZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uIiwgImNhbGN1bGF0ZUJhY2t3YXJkc1JvdGF0aW9uUXVhdGVybmlvbiIsICJwb3NpdGlvbiIsICJyb3RhdGVQb3NpdGlvbiIsICJwb3NpdGlvbkNvbXBvbmVudHMiLCAiZmlyc3QiLCAidmVydGljYWxMaW5lIiwgInJvdGF0ZVZlcnRpY2VzIiwgInZlcnRpY2VzRnJvbUNvb3JkaW5hdGVUdXBsZXNBbmRJbmRleFR1cGxlIiwgInZlcnRpY2VzIiwgInJvdGF0aW9uUXVhdGVybmlvbiIsICJyb3RhdGVkVmVydGljZXMiLCAibWFwIiwgInZlcnRleCIsICJyb3RhdGVkVmVydGV4IiwgImNsb25lIiwgInJvdGF0ZSIsICJjb29yZGluYXRlVHVwbGVzIiwgImluZGV4VHVwbGUiLCAiVmVydGV4IiwgImluZGV4ZXMiLCAiaW5kZXgiLCAiY29vcmRpbmF0ZVR1cGxlIiwgImZyb21Db29yZGluYXRlVHVwbGUiLCAiTWFza2luZ0ZhY2V0IiwgIm1hc2tpbmdFZGdlcyIsICJ2ZXJ0aWNhbExpbmVzIiwgImZvcndhcmRzUm90YXRpb25RdWF0ZXJuaW9uIiwgImJhY2t3YXJkc1JvdGF0aW9uUXVhdGVybmlvbiIsICJnZXRNYXNraW5nRWRnZXMiLCAiZ2V0VmVydGljYWxMaW5lcyIsICJnZXRGb3J3YXJkc1JvdGF0aW9uUXVhdGVybmlvbiIsICJnZXRCYWNrd2FyZHNSb3RhdGlvblF1YXRlcm5pb24iLCAibWFza0ZhY2V0IiwgImZhY2V0IiwgInVubWFza2VkRmFjZXRzIiwgIm1hcmdpbk9mRXJyb3IiLCAidW5tYXNrZWRGYWNldCIsICJjbG9uZSIsICJyb3RhdGUiLCAibWFza2luZ0ZhY2V0IiwgInNtYWxsZXJGYWNldHMiLCAic3BsaXRGYWNldCIsICJtYXNrZWRTbWFsbGVyRmFjZXRzIiwgInVubWFza2VkU21hbGxlckZhY2V0cyIsICJzZXBhcmF0ZSIsICJzbWFsbGVyRmFjZXQiLCAic21hbGxlckZhY2V0TWFza2VkIiwgImlzTWFza2VkIiwgIm1hc2tlZFNtYWxsZXJGYWNldHNMZW5ndGgiLCAibGVuZ3RoIiwgInB1c2giLCAiZm9yRWFjaCIsICJ1bm1hc2tlZFNtYWxsZXJGYWNldCIsICJhZGQiLCAiZmFjZXRzIiwgInZlcnRpY2FsTGluZSIsICJzcGxpdEZhY2V0cyIsICJmcm9tRmFjZXQiLCAiZmFjZXROb3JtYWwiLCAiZ2V0Tm9ybWFsIiwgImZhY2V0VmVydGljZXMiLCAiZ2V0VmVydGljZXMiLCAibm9ybWFsIiwgImFyYml0cmFyeVJvdGF0aW9uUXVhdGVybmlvbiIsICJjYWxjdWxhdGVBcmJpdHJhcnlSb3RhdGlvblF1YXRlcm5pb24iLCAicm90YXRpb25RdWF0ZXJuaW9uIiwgInZlcnRpY2VzIiwgInJvdGF0ZVZlcnRpY2VzIiwgImNhbGN1bGF0ZU1hc2tpbmdFZGdlcyIsICJtYXAiLCAibWFza2luZ0VkZ2UiLCAiVmVydGljYWxMaW5lIiwgImZyb21NYXNraW5nRWRnZSIsICJjYWxjdWxhdGVGb3J3YXJkc1JvdGF0aW9uUXVhdGVybmlvbiIsICJjYWxjdWxhdGVCYWNrd2FyZHNSb3RhdGlvblF1YXRlcm5pb24iLCAidmVydGV4IiwgImluZGV4IiwgInN0YXJ0SW5kZXgiLCAiZW5kSW5kZXgiLCAiVkVSVElDRVNfTEVOR1RIIiwgInN0YXJ0VmVydGV4IiwgImVuZFZlcnRleCIsICJNYXNraW5nRWRnZSIsICJmcm9tU3RhcnRWZXJ0ZXhBbmRFbmRWZXJ0ZXgiLCAiZGV0ZXJtaW5hbnQyIiwgImRldGVybWluYW50MyIsICJkZXRlcm1pbmFudDQiLCAiaWRlbnRpdHkyIiwgImlkZW50aXR5MyIsICJpZGVudGl0eTQiLCAiaW52ZXJ0MiIsICJpbnZlcnQzIiwgImludmVydDQiLCAibXVsdGlwbHkyIiwgIm11bHRpcGx5MyIsICJtdWx0aXBseTQiLCAicGVyc3BlY3RpdmU0IiwgInJvdGF0ZTQiLCAic2NhbGU0IiwgInRyYW5zbGF0ZTQiLCAidHJhbnNwb3NlMiIsICJ0cmFuc3Bvc2UzIiwgInRyYW5zcG9zZTQiLCAibWF0cml4QSIsICJtYXRyaXhCIiwgImEwIiwgImExIiwgImEyIiwgImEzIiwgImIwIiwgImIxIiwgImIyIiwgImIzIiwgImE0IiwgImE1IiwgImE2IiwgImE3IiwgImE4IiwgImI0IiwgImI1IiwgImI2IiwgImI3IiwgImI4IiwgImE5IiwgImExMCIsICJhMTEiLCAiYTEyIiwgImExMyIsICJhMTQiLCAiYTE1IiwgImI5IiwgImIxMCIsICJiMTEiLCAiYjEyIiwgImIxMyIsICJiMTQiLCAiYjE1IiwgIm1hdHJpeCIsICJtMCIsICJtMSIsICJtMiIsICJtMyIsICJtNCIsICJtNSIsICJtNiIsICJtNyIsICJtOCIsICJiMDEiLCAiYjIxIiwgIm05IiwgIm0xMCIsICJtMTEiLCAibTEyIiwgIm0xMyIsICJtMTQiLCAibTE1IiwgImIwMCIsICJiMDIiLCAiYjAzIiwgImIwNCIsICJiMDUiLCAiYjA2IiwgImIwNyIsICJiMDgiLCAiYjA5IiwgImRldGVybWluYW50IiwgInZlY3RvciIsICJ4IiwgInkiLCAieiIsICJhbmdsZSIsICJub3JtYWxpc2UzIiwgInMiLCAiTWF0aCIsICJzaW4iLCAiYyIsICJjb3MiLCAidCIsICJiMjAiLCAiYjIyIiwgImZpZWxkT2ZWaWV3IiwgImFzcGVjdFJhdGlvIiwgInpOZWFyIiwgInpGYXIiLCAiZiIsICJ0YW4iLCAibmYiLCAicmVxdWlyZV9tYXRyaXgiLCAibm9ybWFsc01hdHJpeEZyb21Sb3RhdGlvbnNNYXRyaXgiLCAib2Zmc2V0c01hdHJpeEZyb21PZmZzZXRzIiwgInBvc2l0aW9uTWF0cml4RnJvbURpc3RhbmNlIiwgInBvc2l0aW9uTWF0cml4RnJvbU5vdGhpbmciLCAicG9zaXRpb25NYXRyaXhGcm9tUG9zaXRpb24iLCAicHJvamVjdGlvbk1hdHJpeEZyb21DYW1lcmFBbmRDYW52YXMiLCAicm90YXRpb25zTWF0cml4RnJvbUFuZ2xlcyIsICJyb3RhdGlvbnNNYXRyaXhGcm9tUm90YXRpb25zIiwgInNjYWxlTWF0cml4RnJvbVNjYWxlIiwgInNjYWxlIiwgInNjYWxlTWF0cml4IiwgImlkZW50aXR5NCIsICJzY2FsZTQiLCAib2Zmc2V0cyIsICJvZmZzZXRzTWF0cml4IiwgInRyYW5zbGF0ZTQiLCAicG9zaXRpb25NYXRyaXgiLCAiZGlzdGFuY2UiLCAieCIsICJ5IiwgInoiLCAicG9zaXRpb24iLCAiYW5nbGVzIiwgInJldmVyc2VPcmRlciIsICJyb3RhdGlvbnNNYXRyaXgiLCAiZmlyc3RBbmdsZSIsICJmaXJzdCIsICJzZWNvbmRBbmdsZSIsICJzZWNvbmQiLCAidGhpcmRBbmdsZSIsICJ0aGlyZCIsICJ4QW5nbGUiLCAieUFuZ2xlIiwgInpBbmdsZSIsICJ4QXhpcyIsICJ5QXhpcyIsICJ6QXhpcyIsICJyb3RhdGU0IiwgInJvdGF0aW9ucyIsICJzY2FsYXIiLCAiREVHUkVFU19UT19SQURJQU5TX01VTFRJUExJRVIiLCAic2NhbGUzIiwgIm5vcm1hbHNNYXRyaXgiLCAiaW52ZXJ0NCIsICJ0cmFuc3Bvc2U0IiwgImNhbWVyYSIsICJjYW52YXMiLCAiekZhciIsICJnZXRaRmFyIiwgInpOZWFyIiwgImdldFpOZWFyIiwgIndpZHRoIiwgImdldFdpZHRoIiwgImhlaWdodCIsICJnZXRIZWlnaHQiLCAiZmllbGRPZlZpZXciLCAiZ2V0RmllbGRPZlZpZXciLCAiYXNwZWN0UmF0aW8iLCAicHJvamVjdGlvbk1hdHJpeCIsICJwZXJzcGVjdGl2ZTQiLCAiY29tcG9zZVRyYW5zZm9ybSIsICJzY2FsZSIsICJwb3NpdGlvbiIsICJyb3RhdGlvbnMiLCAibWF0cml4IiwgInNjYWxlTWF0cml4IiwgInNjYWxlTWF0cml4RnJvbVNjYWxlIiwgIm11bHRpcGx5NCIsICJyb3RhdGlvbnNNYXRyaXgiLCAicm90YXRpb25zTWF0cml4RnJvbVJvdGF0aW9ucyIsICJwb3NpdGlvbk1hdHJpeCIsICJwb3NpdGlvbk1hdHJpeEZyb21Qb3NpdGlvbiIsICJ0cmFuc2Zvcm0iLCAidmVjdG9yIiwgInRyYW5zZm9ybTQiLCAic2xpY2UiLCAiTWFzayIsICJFbGVtZW50IiwgInJlZmVyZW5jZSIsICJ0cmFuc2Zvcm0iLCAiZ2V0UmVmZXJlbmNlIiwgImdldFRyYW5zZm9ybSIsICJyZXRyaWV2ZU1hc2tpbmdGYWNldHMiLCAiY2hpbGRFbGVtZW50cyIsICJnZXRDaGlsZEVsZW1lbnRzIiwgImZhY2V0cyIsICJyZXRyaWV2ZUZhY2V0cyIsICJtYXNraW5nRmFjZXRzIiwgIm1hcCIsICJmYWNldCIsICJtYXNraW5nRmFjZXQiLCAiTWFza2luZ0ZhY2V0IiwgImZyb21GYWNldCIsICJtYXNrRWxlbWVudCIsICJlbGVtZW50IiwgIm1hcmdpbk9mRXJyb3IiLCAiZm9yRWFjaCIsICJjaGlsZEVsZW1lbnQiLCAiYXBwbHlUcmFuc2Zvcm0iLCAiY3JlYXRlRmFjZXRzIiwgIm1hc2tGYWNldHMiLCAibWFza3MiLCAiYWRkRmFjZXRzIiwgImNvbG91clJlbmRlcmVyIiwgInRleHR1cmVSZW5kZXJlciIsICJmcm9tUHJvcGVydGllcyIsICJwcm9wZXJ0aWVzIiwgInNjYWxlIiwgInBvc2l0aW9uIiwgInJvdGF0aW9ucyIsICJjb21wb3NlVHJhbnNmb3JtIiwgIm1hc2siLCAiZWxlbWVudEZhY2V0cyIsICJnZXRGYWNldHMiLCAiYWRkIiwgInVubWFza2VkRmFjZXRzIiwgIm1hc2tGYWNldCIsICJzZXRGYWNldHMiLCAicmVxdWlyZV9lbGVtZW50IiwgImVsZW1lbnRGcm9tQ2hpbGRFbGVtZW50cyIsICJlbGVtZW50c0Zyb21DaGlsZEVsZW1lbnRzIiwgImNoaWxkRWxlbWVudHMiLCAiQ2xhc3MiLCAiZWxlbWVudHMiLCAicmVkdWNlIiwgImNoaWxkRWxlbWVudCIsICJwcm90b3R5cGUiLCAiaXNQcm90b3R5cGVPZiIsICJlbGVtZW50IiwgInB1c2giLCAiQ2FudmFzRWxlbWVudCIsICJFbGVtZW50IiwgIm1hc2tSZWZlcmVuY2UiLCAidHJhbnNmb3JtIiwgImZhY2V0cyIsICJtYXNrcyIsICJnZXRNYXNrUmVmZXJlbmNlIiwgImdldFRyYW5zZm9ybSIsICJnZXRGYWNldHMiLCAiZ2V0TWFza3MiLCAic2V0RmFjZXRzIiwgImFwcGx5TWFzayIsICJtYXJnaW5PZkVycm9yIiwgIm1hc2siLCAiZmluZCIsICJyZWZlcmVuY2UiLCAiZ2V0UmVmZXJlbmNlIiwgImVsZW1lbnQiLCAibWFza0VsZW1lbnQiLCAiYXBwbHlUcmFuc2Zvcm0iLCAiY2hpbGRFbGVtZW50cyIsICJnZXRDaGlsZEVsZW1lbnRzIiwgImZvckVhY2giLCAiZmFjZXQiLCAiY2hpbGRFbGVtZW50IiwgImNyZWF0ZUZhY2V0cyIsICJtYXNrRmFjZXRzIiwgImFkZEZhY2V0cyIsICJjb2xvdXJSZW5kZXJlciIsICJ0ZXh0dXJlUmVuZGVyZXIiLCAiZnJvbVByb3BlcnRpZXMiLCAiQ2xhc3MiLCAicHJvcGVydGllcyIsICJyZW1haW5pbmdBcmd1bWVudHMiLCAic2NhbGUiLCAicG9zaXRpb24iLCAicm90YXRpb25zIiwgImNvbXBvc2VUcmFuc2Zvcm0iLCAiZWxlbWVudHNGcm9tQ2hpbGRFbGVtZW50cyIsICJNYXNrIiwgImNhbnZhc0VsZW1lbnQiLCAiRnVuY3Rpb25DYW52YXNFbGVtZW50IiwgIkNhbnZhc0VsZW1lbnQiLCAiZnJvbVByb3BlcnRpZXMiLCAicHJvcGVydGllcyIsICJmdW5jdGlvbkNhbnZhc0VsZW1lbnQiLCAicmVtb3ZlRmFsc2V5RWxlbWVudHMiLCAiZWxlbWVudHMiLCAicmVkdWNlIiwgImVsZW1lbnQiLCAicHVzaCIsICJjcmVhdGVFbGVtZW50IiwgImZpcnN0QXJndW1lbnQiLCAicHJvcGVydGllcyIsICJjaGlsZEVsZW1lbnRzIiwgInNhbml0aXNlQ2hpbGRFbGVtZW50cyIsICJlbGVtZW50IiwgIkVsZW1lbnQiLCAiaXNQcm90b3R5cGVPZiIsICJDbGFzcyIsICJPYmplY3QiLCAiYXNzaWduIiwgImZyb21Qcm9wZXJ0aWVzIiwgIkZVTkNUSU9OIiwgImZ1bmMiLCAiZ3VhcmFudGVlIiwgIkZ1bmN0aW9uQ2FudmFzRWxlbWVudCIsICJSZWFjdCIsICJmbGF0dGVuIiwgInJlbW92ZUZhbHNleUVsZW1lbnRzIiwgIk9iamVjdCIsICJhc3NpZ24iLCAiZ2xvYmFsVGhpcyIsICJSZWFjdCIsICJjbGVhckRlcHRoIiwgImRlcHRoIiwgIkRFRkFVTFRfREVQVEgiLCAiY29udGV4dCIsICJjbGVhckRlcHRoQnVmZmVyIiwgIkRFUFRIX0JVRkZFUl9CSVQiLCAibWFzayIsICJjbGVhciIsICJlbmFibGVEZXB0aFRlc3RpbmciLCAiREVQVEhfVEVTVCIsICJMRVFVQUwiLCAiY2FwYWNpdHkiLCAiZGVwdGhDb21wYXJpc29uRnVuY3Rpb24iLCAiZW5hYmxlIiwgImRlcHRoRnVuYyIsICJkZXB0aE1peGlucyIsICJTSEFERVJfRVJST1IiLCAiV0VCX0dMX0NPTlRFWFRfRVJST1IiLCAiY3JlYXRlU2hhZGVyIiwgInR5cGUiLCAic2hhZGVyU291cmNlIiwgIkNPTVBJTEVfU1RBVFVTIiwgImNvbnRleHQiLCAicG5hbWUiLCAic2hhZGVyIiwgImNvbXBpbGVTaGFkZXIiLCAiY29tcGlsZVN0YXR1cyIsICJnZXRTaGFkZXJQYXJhbWV0ZXIiLCAiRXJyb3IiLCAiU0hBREVSX0VSUk9SIiwgImNyZWF0ZVZlcnRleFNoYWRlciIsICJ2ZXJ0ZXhTaGFkZXJTb3VyY2UiLCAiY2FudmFzIiwgIlZFUlRFWF9TSEFERVIiLCAidmVydGV4U2hhZGVyIiwgImNyZWF0ZUZyYWdtZW50U2hhZGVyIiwgImZyYWdtZW50U2hhZGVyU291cmNlIiwgIkZSQUdNRU5UX1NIQURFUiIsICJmcmFnbWVudFNoYWRlciIsICJzaGFkZXJNaXhpbnMiLCAiY3JlYXRlRWxlbWVudEJ1ZmZlciIsICJkYXRhIiwgIkVMRU1FTlRfQVJSQVlfQlVGRkVSIiwgIlNUQVRJQ19EUkFXIiwgImNvbnRleHQiLCAidGFyZ2V0IiwgInVzYWdlIiwgInVpbnQxNkFycmF5IiwgIlVpbnQxNkFycmF5IiwgImVsZW1lbnRCdWZmZXIiLCAiY3JlYXRlQnVmZmVyIiwgImJpbmRCdWZmZXIiLCAiYnVmZmVyRGF0YSIsICJiaW5kRWxlbWVudEJ1ZmZlciIsICJBUlJBWV9CVUZGRVIiLCAiYnVmZmVyIiwgImZsb2F0MzJBcnJheSIsICJGbG9hdDMyQXJyYXkiLCAiYXR0cmlidXRlTG9jYXRpb24iLCAiY29tcG9uZW50cyIsICJGTE9BVCIsICJ0eXBlIiwgIm5vcm1hbGl6ZSIsICJzdHJpZGUiLCAib2Zmc2V0IiwgInZlcnRleEF0dHJpYlBvaW50ZXIiLCAiZW5hYmxlVmVydGV4QXR0cmliQXJyYXkiLCAiYnVmZmVyTWl4aW5zIiwgImNsZWFyQ29sb3VyIiwgImNvbG91ciIsICJyIiwgImciLCAiYiIsICJhIiwgImNvbnRleHQiLCAiY2xlYXJDb2xvciIsICJjbGVhckNvbG91ckJ1ZmZlciIsICJDT0xPUl9CVUZGRVJfQklUIiwgIm1hc2siLCAiY2xlYXIiLCAiY29sb3VyTWl4aW5zIiwgInJlcXVpcmVfbWF0cml4IiwgImFwcGx5TWF0cml4IiwgInVuaWZvcm1Mb2NhdGlvbiIsICJtYXRyaXgiLCAidHJhbnNwb3NlIiwgImNvbnRleHQiLCAidW5pZm9ybU1hdHJpeDRmdiIsICJtYXRyaXhNaXhpbnMiLCAiY3JlYXRlVGV4dHVyZSIsICJpbWFnZSIsICJpbmRleCIsICJyZXBlYXQiLCAiUkdCQSIsICJMSU5FQVIiLCAiVU5TSUdORURfQllURSIsICJURVhUVVJFMCIsICJURVhUVVJFXzJEIiwgIlRFWFRVUkVfV1JBUF9TIiwgIlRFWFRVUkVfV1JBUF9UIiwgIlVOUEFDS19GTElQX1lfV0VCR0wiLCAiQ0xBTVBfVE9fRURHRSIsICJORUFSRVNUIiwgIlJFUEVBVCIsICJURVhUVVJFX01JTl9GSUxURVIiLCAiY29udGV4dCIsICJ0YXJnZXQiLCAibGV2ZWwiLCAiaW50ZXJuYWxGb3JtYXQiLCAiZm9ybWF0IiwgInR5cGUiLCAidGV4dHVyZSIsICJhY3RpdmVUZXh0dXJlIiwgImJpbmRUZXh0dXJlIiwgInBpeGVsU3RvcmVpIiwgInRleEltYWdlMkQiLCAidGV4UGFyYW1ldGVyaSIsICJlbmFibGVBbmlzb3Ryb3BpY0ZpbHRlcmluZyIsICJleHRlbnNpb24iLCAiZ2V0RXh0ZW5zaW9uIiwgIkVYVF9URVhUVVJFX0ZJTFRFUl9BTklTT1RST1BJQyIsICJNT1pfRVhUX1RFWFRVUkVfRklMVEVSX0FOSVNPVFJPUElDIiwgIldFQktJVF9FWFRfVEVYVFVSRV9GSUxURVJfQU5JU09UUk9QSUMiLCAiTUFYX1RFWFRVUkVfTUFYX0FOSVNPVFJPUFlfRVhUIiwgIlRFWFRVUkVfTUFYX0FOSVNPVFJPUFlfRVhUIiwgIm1heGltdW0iLCAiZ2V0UGFyYW1ldGVyIiwgInRleFBhcmFtZXRlcmYiLCAidGV4dHVyZU1peGlucyIsICJjcmVhdGVQcm9ncmFtIiwgInZlcnRleFNoYWRlciIsICJmcmFnbWVudFNoYWRlciIsICJwcm9ncmFtIiwgImNvbnRleHQiLCAiYXR0YWNoU2hhZGVyIiwgImxpbmtQcm9ncmFtIiwgInVzZVByb2dyYW0iLCAicHJvZ3JhbU1peGlucyIsICJlbmFibGVCbGVuZGluZyIsICJCTEVORCIsICJTUkNfQUxQSEEiLCAiT05FIiwgImNvbnRleHQiLCAiY2FwYWNpdHkiLCAic291cmNlRmFjdG9yIiwgImRlc3RpbmF0aW9uRmFjdG9yIiwgImVuYWJsZSIsICJibGVuZEZ1bmMiLCAiYmxlbmRpbmdNaXhpbnMiLCAiZ2V0VW5pZm9ybUxvY2F0aW9uIiwgInByb2dyYW0iLCAibmFtZSIsICJjb250ZXh0IiwgImdldEF0dHJpYnV0ZUxvY2F0aW9uIiwgImdldEF0dHJpYkxvY2F0aW9uIiwgInNldFVuaWZvcm1Mb2NhdGlvbkludGVnZXJWYWx1ZSIsICJ1bmlmb3JtTG9jYXRpb24iLCAiaW50ZWdlclZhbHVlIiwgInVuaWZvcm0xaSIsICJsb2NhdGlvbk1peGlucyIsICJyZXF1aXJlX2NhbnZhcyIsICJDYW52YXMiLCAic2VsZWN0b3IiLCAiQ0FOVkFTIiwgImRvbUVsZW1lbnQiLCAiZG9tRWxlbWVudEZyb21TZWxlY3RvciIsICJjb250ZXh0IiwgImNvbnRleHRGcm9tRE9NRWxlbWVudCIsICJlbmFibGVEZXB0aFRlc3RpbmciLCAiZ2V0RE9NRWxlbWVudCIsICJnZXRDb250ZXh0IiwgImdldFdpZHRoIiwgIndpZHRoIiwgImdldEhlaWdodCIsICJoZWlnaHQiLCAiZ2V0Q2xpZW50V2lkdGgiLCAiY2xpZW50V2lkdGgiLCAiZ2V0Q2xpZW50SGVpZ2h0IiwgImNsaWVudEhlaWdodCIsICJzZXRXaWR0aCIsICJzZXRBdHRyaWJ1dGUiLCAiV0lEVEgiLCAic2V0SGVpZ2h0IiwgIkhFSUdIVCIsICJyZXNpemUiLCAieCIsICJ5IiwgInZpZXdwb3J0IiwgImNsZWFyIiwgImNvbG91ciIsICJjbGVhckNvbG91ciIsICJjbGVhckRlcHRoIiwgImNsZWFyRGVwdGhCdWZmZXIiLCAiY2xlYXJDb2xvdXJCdWZmZXIiLCAicmVuZGVyIiwgInJlbmRlcmVyIiwgIm9mZnNldHNNYXRyaXgiLCAibm9ybWFsc01hdHJpeCIsICJwb3NpdGlvbk1hdHJpeCIsICJyb3RhdGlvbnNNYXRyaXgiLCAicHJvamVjdGlvbk1hdHJpeCIsICJvZmZzZXRzTWF0cml4VW5pZm9ybUxvY2F0aW9uIiwgImdldE9mZnNldHNNYXRyaXhVbmlmb3JtTG9jYXRpb24iLCAibm9ybWFsc01hdHJpeFVuaWZvcm1Mb2NhdGlvbiIsICJnZXROb3JtYWxzTWF0cml4VW5pZm9ybUxvY2F0aW9uIiwgInBvc2l0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uIiwgImdldFBvc2l0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uIiwgInJvdGF0aW9uc01hdHJpeFVuaWZvcm1Mb2NhdGlvbiIsICJnZXRSb3RhdGlvbnNNYXRyaXhVbmlmb3JtTG9jYXRpb24iLCAicHJvamVjdGlvbk1hdHJpeFVuaWZvcm1Mb2NhdGlvbiIsICJnZXRQcm9qZWN0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uIiwgImFwcGx5TWF0cml4IiwgImRyYXdFbGVtZW50cyIsICJzdGFydCIsICJmaW5pc2giLCAiVFJJQU5HTEVTIiwgIlVOU0lHTkVEX1NIT1JUIiwgIm1vZGUiLCAidHlwZSIsICJjb3VudCIsICJvZmZzZXQiLCAiT2JqZWN0IiwgImFzc2lnbiIsICJwcm90b3R5cGUiLCAiZGVwdGhNaXhpbnMiLCAic2hhZGVyTWl4aW5zIiwgImJ1ZmZlck1peGlucyIsICJjb2xvdXJNaXhpbnMiLCAibWF0cml4TWl4aW5zIiwgInRleHR1cmVNaXhpbnMiLCAicHJvZ3JhbU1peGlucyIsICJibGVuZGluZ01peGlucyIsICJsb2NhdGlvbk1peGlucyIsICJTVFJJTkciLCAiZG9jdW1lbnQiLCAicXVlcnlTZWxlY3RvckFsbCIsICJXRUJHTCIsICJFcnJvciIsICJXRUJfR0xfQ09OVEVYVF9FUlJPUiIsICJjcmVhdGVQcm9ncmFtIiwgIlJlbmRlcmVyIiwgImZhY2V0cyIsICJwcm9ncmFtIiwgInJlbmRlcmVyRGF0YSIsICJyZW5kZXJlckJ1ZmZlcnMiLCAidW5pZm9ybUxvY2F0aW9ucyIsICJhdHRyaWJ1dGVMb2NhdGlvbnMiLCAiZ2V0RmFjZXRzIiwgImdldFByb2dyYW0iLCAiZ2V0UmVuZGVyZXJEYXRhIiwgImdldFJlbmRlcmVyQnVmZmVycyIsICJnZXRVbmlmb3JtTG9jYXRpb25zIiwgImdldEF0dHJpYnV0ZUxvY2F0aW9ucyIsICJnZXRDb3VudCIsICJnZXRPZmZzZXRzTWF0cml4VW5pZm9ybUxvY2F0aW9uIiwgImdldE5vcm1hbHNNYXRyaXhVbmlmb3JtTG9jYXRpb24iLCAiZ2V0UG9zaXRpb25NYXRyaXhVbmlmb3JtTG9jYXRpb24iLCAiZ2V0Um90YXRpb25zTWF0cml4VW5pZm9ybUxvY2F0aW9uIiwgImdldFByb2plY3Rpb25NYXRyaXhVbmlmb3JtTG9jYXRpb24iLCAiZ2V0VmVydGV4UG9zaXRpb25BdHRyaWJ1dGVMb2NhdGlvbiIsICJnZXRWZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVMb2NhdGlvbiIsICJhZGRGYWNldHMiLCAiYWRkIiwgInZlcnRleFNoYWRlclNvdXJjZSIsICJmcmFnbWVudFNoYWRlclNvdXJjZSIsICJjYW52YXMiLCAidmVydGV4U2hhZGVyIiwgImNyZWF0ZVZlcnRleFNoYWRlciIsICJmcmFnbWVudFNoYWRlciIsICJjcmVhdGVGcmFnbWVudFNoYWRlciIsICJSZW5kZXJlckRhdGEiLCAidmVydGV4UG9zaXRpb25zRGF0YSIsICJ2ZXJ0ZXhOb3JtYWxzRGF0YSIsICJ2ZXJ0ZXhJbmRleGVzRGF0YSIsICJnZXRDb3VudCIsICJ2ZXJ0ZXhJbmRleGVzRGF0YUxlbmd0aCIsICJsZW5ndGgiLCAiY291bnQiLCAiZ2V0VmVydGV4UG9zaXRpb25zRGF0YSIsICJnZXRWZXJ0ZXhOb3JtYWxzRGF0YSIsICJnZXRWZXJ0ZXhJbmRleGVzRGF0YSIsICJhZGRWZXJ0ZXhQb3NpdGlvbnMiLCAidmVydGV4UG9zaXRpb25zIiwgImZsYXR0ZW4iLCAiYWRkIiwgImFkZFZlcnRleE5vcm1hbHMiLCAidmVydGV4Tm9ybWFscyIsICJhZGRWZXJ0ZXhJbmRleGVzIiwgInZlcnRleEluZGV4ZXMiLCAiZnJvbU5vdGhpbmciLCAiQ2xhc3MiLCAicmVtYWluaW5nQXJndW1lbnRzIiwgInJlbmRlcmVyRGF0YSIsICJyZXF1aXJlX2NvbG91ciIsICJDb2xvdXJSZW5kZXJlckRhdGEiLCAiUmVuZGVyZXJEYXRhIiwgInZlcnRleFBvc2l0aW9uc0RhdGEiLCAidmVydGV4Tm9ybWFsc0RhdGEiLCAidmVydGV4SW5kZXhlc0RhdGEiLCAidmVydGV4Q29sb3Vyc0RhdGEiLCAiZ2V0VmVydGV4Q29sb3Vyc0RhdGEiLCAiYWRkVmVydGV4Q29sb3VycyIsICJ2ZXJ0ZXhDb2xvdXJzIiwgImZsYXR0ZW4iLCAiYWRkIiwgImZyb21Ob3RoaW5nIiwgImNvbG91clJlbmRlcmVyRGF0YSIsICJub3JtYWxzTWF0cml4TmFtZSIsICJ2ZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVOYW1lIiwgImxpZ2h0aW5nU291cmNlIiwgIlN0cmluZyIsICJvZmZzZXRzTWF0cml4TmFtZSIsICJwb3NpdGlvbk1hdHJpeE5hbWUiLCAicHJvamVjdGlvbk1hdHJpeE5hbWUiLCAicm90YXRpb25zTWF0cml4TmFtZSIsICJ2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZU5hbWUiLCAicG9zaXRpb25Tb3VyY2UiLCAiU3RyaW5nIiwgInZlcnRleENvbG91ckF0dHJpYnV0ZU5hbWUiLCAidmVydGV4U2hhZGVyU291cmNlIiwgIlN0cmluZyIsICJsaWdodGluZ1NvdXJjZSIsICJwb3NpdGlvblNvdXJjZSIsICJmcmFnbWVudFNoYWRlclNvdXJjZSIsICJTdHJpbmciLCAiUmVuZGVyZXJCdWZmZXJzIiwgInZlcnRleE5vcm1hbENvbXBvbmVudHMiLCAidmVydGV4UG9zaXRpb25Db21wb25lbnRzIiwgInZlcnRleFBvc2l0aW9uc0J1ZmZlciIsICJ2ZXJ0ZXhOb3JtYWxzQnVmZmVyIiwgInZlcnRleEluZGV4ZXNFbGVtZW50QnVmZmVyIiwgImNyZWF0ZVZlcnRleFBvc2l0aW9uc0J1ZmZlciIsICJ2ZXJ0ZXhQb3NpdGlvbnNEYXRhIiwgImNhbnZhcyIsICJjcmVhdGVCdWZmZXIiLCAiY3JlYXRlVmVydGV4Tm9ybWFsc0J1ZmZlciIsICJ2ZXJ0ZXhOb3JtYWxzRGF0YSIsICJjcmVhdGVWZXJ0ZXhJbmRleGVzRWxlbWVudEJ1ZmZlciIsICJ2ZXJ0ZXhJbmRleGVzRGF0YSIsICJjcmVhdGVFbGVtZW50QnVmZmVyIiwgImJpbmRWZXJ0ZXhOb3JtYWxzQnVmZmVyIiwgInZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uIiwgImJpbmRCdWZmZXIiLCAiYmluZFZlcnRleFBvc2l0aW9uc0J1ZmZlciIsICJ2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uIiwgImJpbmRWZXJ0ZXhJbmRleGVzRWxlbWVudEJ1ZmZlciIsICJiaW5kRWxlbWVudEJ1ZmZlciIsICJjcmVhdGVCdWZmZXJzIiwgImJpbmRCdWZmZXJzIiwgImZyb21Ob3RoaW5nIiwgIkNsYXNzIiwgInJlbWFpbmluZ0FyZ3VtZW50cyIsICJyZW5kZXJlckJ1ZmZlcnMiLCAicmVxdWlyZV9jb2xvdXIiLCAiQ29sb3VyUmVuZGVyZXJCdWZmZXJzIiwgInZlcnRleENvbG91ckNvbXBvbmVudHMiLCAiUmVuZGVyZXJCdWZmZXJzIiwgInZlcnRleFBvc2l0aW9uc0J1ZmZlciIsICJ2ZXJ0ZXhOb3JtYWxzQnVmZmVyIiwgInZlcnRleEluZGV4ZXNFbGVtZW50QnVmZmVyIiwgInZlcnRleENvbG91cnNCdWZmZXIiLCAiY3JlYXRlVmVydGV4Q29sb3Vyc0J1ZmZlciIsICJ2ZXJ0ZXhDb2xvdXJzRGF0YSIsICJjYW52YXMiLCAiY3JlYXRlQnVmZmVyIiwgImJpbmRWZXJ0ZXhDb2xvdXJzQnVmZmVyIiwgInZlcnRleENvbG91ckF0dHJpYnV0ZUxvY2F0aW9uIiwgImJpbmRCdWZmZXIiLCAiY3JlYXRlQnVmZmVycyIsICJ2ZXJ0ZXhQb3NpdGlvbnNEYXRhIiwgInZlcnRleE5vcm1hbHNEYXRhIiwgInZlcnRleEluZGV4ZXNEYXRhIiwgImJpbmRCdWZmZXJzIiwgInZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uIiwgInZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24iLCAiZnJvbU5vdGhpbmciLCAiY29sb3VyUmVuZGVyZXJCdWZmZXJzIiwgIlVuaWZvcm1Mb2NhdGlvbnMiLCAib2Zmc2V0c01hdHJpeFVuaWZvcm1Mb2NhdGlvbiIsICJub3JtYWxzTWF0cml4VW5pZm9ybUxvY2F0aW9uIiwgInBvc2l0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uIiwgInJvdGF0aW9uc01hdHJpeFVuaWZvcm1Mb2NhdGlvbiIsICJwcm9qZWN0aW9uTWF0cml4VW5pZm9ybUxvY2F0aW9uIiwgImdldE9mZnNldHNNYXRyaXhVbmlmb3JtTG9jYXRpb24iLCAiZ2V0Tm9ybWFsc01hdHJpeFVuaWZvcm1Mb2NhdGlvbiIsICJnZXRQb3NpdGlvbk1hdHJpeFVuaWZvcm1Mb2NhdGlvbiIsICJnZXRSb3RhdGlvbnNNYXRyaXhVbmlmb3JtTG9jYXRpb24iLCAiZ2V0UHJvamVjdGlvbk1hdHJpeFVuaWZvcm1Mb2NhdGlvbiIsICJmcm9tUHJvZ3JhbSIsICJDbGFzcyIsICJwcm9ncmFtIiwgImNhbnZhcyIsICJyZW1haW5pbmdBcmd1bWVudHMiLCAiZ2V0VW5pZm9ybUxvY2F0aW9uIiwgIm9mZnNldHNNYXRyaXhOYW1lIiwgIm5vcm1hbHNNYXRyaXhOYW1lIiwgInBvc2l0aW9uTWF0cml4TmFtZSIsICJyb3RhdGlvbnNNYXRyaXhOYW1lIiwgInByb2plY3Rpb25NYXRyaXhOYW1lIiwgInVuaWZvcm1Mb2NhdGlvbnMiLCAicmVxdWlyZV91bmlmb3JtIiwgIkNvbG91clVuaWZvcm1Mb2NhdGlvbnMiLCAiVW5pZm9ybUxvY2F0aW9ucyIsICJmcm9tUHJvZ3JhbSIsICJwcm9ncmFtIiwgImNhbnZhcyIsICJBdHRyaWJ1dGVMb2NhdGlvbnMiLCAidmVydGV4UG9zaXRpb25BdHRyaWJ1dGVMb2NhdGlvbiIsICJ2ZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVMb2NhdGlvbiIsICJnZXRWZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uIiwgImdldFZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uIiwgImZyb21Qcm9ncmFtIiwgIkNsYXNzIiwgInByb2dyYW0iLCAiY2FudmFzIiwgInJlbWFpbmluZ0FyZ3VtZW50cyIsICJnZXRBdHRyaWJ1dGVMb2NhdGlvbiIsICJ2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZU5hbWUiLCAidmVydGV4Tm9ybWFsQXR0cmlidXRlTmFtZSIsICJhdHRyaWJ1dGVMb2NhdGlvbnMiLCAicmVxdWlyZV9hdHRyaWJ1dGUiLCAiQ29sb3VyQXR0cmlidXRlTG9jYXRpb25zIiwgIkF0dHJpYnV0ZUxvY2F0aW9ucyIsICJ2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uIiwgInZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uIiwgInZlcnRleENvbG91ckF0dHJpYnV0ZUxvY2F0aW9uIiwgImdldFZlcnRleENvbG91ckF0dHJpYnV0ZUxvY2F0aW9uIiwgImZyb21Qcm9ncmFtIiwgInByb2dyYW0iLCAiY2FudmFzIiwgImdldEF0dHJpYnV0ZUxvY2F0aW9uIiwgInZlcnRleENvbG91ckF0dHJpYnV0ZU5hbWUiLCAiY29sb3VyQXR0cmlidXRlTG9jYXRpb25zIiwgInJlcXVpcmVfY29sb3VyIiwgIkNvbG91clJlbmRlcmVyIiwgIlJlbmRlcmVyIiwgImdldFZlcnRleENvbG91ckF0dHJpYnV0ZUxvY2F0aW9uIiwgImF0dHJpYnV0ZUxvY2F0aW9ucyIsICJnZXRBdHRyaWJ1dGVMb2NhdGlvbnMiLCAidmVydGV4Q29sb3VyQXR0cmlidXRlTG9jYXRpb24iLCAiY3JlYXRlQnVmZmVycyIsICJjYW52YXMiLCAiZmFjZXRzIiwgImdldEZhY2V0cyIsICJ2ZXJ0ZXhJbmRleGVzIiwgInZlcnRleE5vcm1hbHMiLCAidmVydGV4UG9zaXRpb25zIiwgInZlcnRleENvbG91cnMiLCAiZm9yRWFjaCIsICJmYWNldCIsICJpbmRleCIsICJjb2xvdXJlZEZhY2V0IiwgImZhY2V0VmVydGV4SW5kZXhlcyIsICJnZXRWZXJ0ZXhJbmRleGVzIiwgImZhY2V0VmVydGV4Tm9ybWFscyIsICJnZXRWZXJ0ZXhOb3JtYWxzIiwgImZhY2V0VmVydGV4UG9zaXRpb25zIiwgImdldFZlcnRleFBvc2l0aW9ucyIsICJjb2xvdXJlZEZhY2V0VmVydGV4Q29sb3VycyIsICJnZXRWZXJ0ZXhDb2xvdXJzIiwgImFkZCIsICJyZW5kZXJlckRhdGEiLCAiZ2V0UmVuZGVyZXJEYXRhIiwgImFkZFZlcnRleEluZGV4ZXMiLCAiYWRkVmVydGV4Tm9ybWFscyIsICJhZGRWZXJ0ZXhDb2xvdXJzIiwgImFkZFZlcnRleFBvc2l0aW9ucyIsICJyZW5kZXJlckJ1ZmZlcnMiLCAiZ2V0UmVuZGVyZXJCdWZmZXJzIiwgInZlcnRleFBvc2l0aW9uc0RhdGEiLCAiZ2V0VmVydGV4UG9zaXRpb25zRGF0YSIsICJ2ZXJ0ZXhOb3JtYWxzRGF0YSIsICJnZXRWZXJ0ZXhOb3JtYWxzRGF0YSIsICJ2ZXJ0ZXhJbmRleGVzRGF0YSIsICJnZXRWZXJ0ZXhJbmRleGVzRGF0YSIsICJ2ZXJ0ZXhDb2xvdXJzRGF0YSIsICJnZXRWZXJ0ZXhDb2xvdXJzRGF0YSIsICJiaW5kQnVmZmVycyIsICJ2ZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVMb2NhdGlvbiIsICJnZXRWZXJ0ZXhOb3JtYWxBdHRyaWJ1dGVMb2NhdGlvbiIsICJ2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uIiwgImdldFZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24iLCAicmVuZGVyIiwgIm9mZnNldHNNYXRyaXgiLCAibm9ybWFsc01hdHJpeCIsICJwb3NpdGlvbk1hdHJpeCIsICJyb3RhdGlvbnNNYXRyaXgiLCAicHJvamVjdGlvbk1hdHJpeCIsICJwcm9ncmFtIiwgImdldFByb2dyYW0iLCAidXNlUHJvZ3JhbSIsICJyZW5kZXJlciIsICJjb3VudCIsICJnZXRDb3VudCIsICJzdGFydCIsICJmaW5pc2giLCAiZHJhd0VsZW1lbnRzIiwgImZyb21Ob3RoaW5nIiwgImNyZWF0ZVByb2dyYW0iLCAidmVydGV4U2hhZGVyU291cmNlIiwgImZyYWdtZW50U2hhZGVyU291cmNlIiwgImNvbG91clJlbmRlcmVyRGF0YSIsICJDb2xvdXJSZW5kZXJlckRhdGEiLCAiY29sb3VyUmVuZGVyZXJCdWZmZXJzIiwgIkNvbG91clJlbmRlcmVyQnVmZmVycyIsICJjb2xvdXJVbmlmb3JtTG9jYXRpb25zIiwgIkNvbG91clVuaWZvcm1Mb2NhdGlvbnMiLCAiZnJvbVByb2dyYW0iLCAiY29sb3VyQXR0cmlidXRlTG9jYXRpb25zIiwgIkNvbG91ckF0dHJpYnV0ZUxvY2F0aW9ucyIsICJ1bmlmb3JtTG9jYXRpb25zIiwgImNvbG91clJlbmRlcmVyIiwgInJlcXVpcmVfdmVydGV4U2hhZGVyIiwgInRleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTmFtZSIsICJ2ZXJ0ZXhTaGFkZXJTb3VyY2UiLCAiU3RyaW5nIiwgImxpZ2h0aW5nU291cmNlIiwgInBvc2l0aW9uU291cmNlIiwgInJlcXVpcmVfdGV4dHVyZSIsICJUZXh0dXJlUmVuZGVyZXJEYXRhIiwgIlJlbmRlcmVyRGF0YSIsICJ2ZXJ0ZXhQb3NpdGlvbnNEYXRhIiwgInZlcnRleE5vcm1hbHNEYXRhIiwgInZlcnRleEluZGV4ZXNEYXRhIiwgInZlcnRleFRleHR1cmVDb29yZGluYXRlc0RhdGEiLCAiZ2V0VmVydGV4VGV4dHVyZUNvb3JkaW5hdGVzRGF0YSIsICJhZGRWZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyIsICJ2ZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyIsICJmbGF0dGVuIiwgImFkZCIsICJmcm9tTm90aGluZyIsICJ0ZXh0dXJlUmVuZGVyZXJEYXRhIiwgInJlcXVpcmVfZnJhZ21lbnRTaGFkZXIiLCAic2FtcGxlck5hbWUiLCAiZnJhZ21lbnRTaGFkZXJTb3VyY2UiLCAiU3RyaW5nIiwgInJlcXVpcmVfdGV4dHVyZSIsICJUZXh0dXJlUmVuZGVyZXJCdWZmZXJzIiwgInRleHR1cmVDb29yZGluYXRlQ29tcG9uZW50cyIsICJSZW5kZXJlckJ1ZmZlcnMiLCAidmVydGV4UG9zaXRpb25zQnVmZmVyIiwgInZlcnRleE5vcm1hbHNCdWZmZXIiLCAidmVydGV4SW5kZXhlc0VsZW1lbnRCdWZmZXIiLCAidGV4dHVyZUNvb3JkaW5hdGVzQnVmZmVyIiwgImNyZWF0ZVRleHR1cmVDb29yZGluYXRlc0J1ZmZlciIsICJ0ZXh0dXJlQ29vcmRpbmF0ZXNEYXRhIiwgImNhbnZhcyIsICJjcmVhdGVCdWZmZXIiLCAiYmluZFRleHR1cmVDb29yZGluYXRlc0J1ZmZlciIsICJ0ZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZUxvY2F0aW9uIiwgImJpbmRCdWZmZXIiLCAiY3JlYXRlQnVmZmVycyIsICJ2ZXJ0ZXhQb3NpdGlvbnNEYXRhIiwgInZlcnRleE5vcm1hbHNEYXRhIiwgInZlcnRleEluZGV4ZXNEYXRhIiwgImJpbmRCdWZmZXJzIiwgInZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uIiwgInZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24iLCAiZnJvbU5vdGhpbmciLCAidGV4dHVyZVJlbmRlcmVyQnVmZmVycyIsICJyZXF1aXJlX3VuaWZvcm0iLCAiVGV4dHVyZVVuaWZvcm1Mb2NhdGlvbnMiLCAiVW5pZm9ybUxvY2F0aW9ucyIsICJvZmZzZXRzTWF0cml4VW5pZm9ybUxvY2F0aW9uIiwgIm5vcm1hbHNNYXRyaXhVbmlmb3JtTG9jYXRpb24iLCAicG9zaXRpb25NYXRyaXhVbmlmb3JtTG9jYXRpb24iLCAicm90YXRpb25zTWF0cml4VW5pZm9ybUxvY2F0aW9uIiwgInByb2plY3Rpb25NYXRyaXhVbmlmb3JtTG9jYXRpb24iLCAic2FtcGxlclVuaWZvcm1Mb2NhdGlvbiIsICJnZXRTYW1wbGVyVW5pZm9ybUxvY2F0aW9uIiwgImZyb21Qcm9ncmFtIiwgInByb2dyYW0iLCAiY2FudmFzIiwgImdldFVuaWZvcm1Mb2NhdGlvbiIsICJzYW1wbGVyTmFtZSIsICJ0ZXh0dXJlVW5pZm9ybUxvY2F0aW9ucyIsICJyZXF1aXJlX2F0dHJpYnV0ZSIsICJUZXh0dXJlQXR0cmlidXRlTG9jYXRpb25zIiwgIkF0dHJpYnV0ZUxvY2F0aW9ucyIsICJ2ZXJ0ZXhQb3NpdGlvbkF0dHJpYnV0ZUxvY2F0aW9uIiwgInZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uIiwgInRleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTG9jYXRpb24iLCAiZ2V0VGV4dHVyZUNvb3JkaW5hdGVBdHRyaWJ1dGVMb2NhdGlvbiIsICJmcm9tUHJvZ3JhbSIsICJwcm9ncmFtIiwgImNhbnZhcyIsICJnZXRBdHRyaWJ1dGVMb2NhdGlvbiIsICJ0ZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZU5hbWUiLCAidGV4dHVyZUF0dHJpYnV0ZUxvY2F0aW9ucyIsICJyZXF1aXJlX3RleHR1cmUiLCAiVGV4dHVyZVJlbmRlcmVyIiwgIlJlbmRlcmVyIiwgImdldFRleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTG9jYXRpb24iLCAiYXR0cmlidXRlTG9jYXRpb25zIiwgImdldEF0dHJpYnV0ZUxvY2F0aW9ucyIsICJ0ZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZUxvY2F0aW9uIiwgImNyZWF0ZUJ1ZmZlcnMiLCAiY2FudmFzIiwgInJlbmRlcmVyRGF0YSIsICJnZXRSZW5kZXJlckRhdGEiLCAicmVuZGVyZXJCdWZmZXJzIiwgImdldFJlbmRlcmVyQnVmZmVycyIsICJ2ZXJ0ZXhQb3NpdGlvbnNEYXRhIiwgImdldFZlcnRleFBvc2l0aW9uc0RhdGEiLCAidmVydGV4Tm9ybWFsc0RhdGEiLCAiZ2V0VmVydGV4Tm9ybWFsc0RhdGEiLCAidmVydGV4SW5kZXhlc0RhdGEiLCAiZ2V0VmVydGV4SW5kZXhlc0RhdGEiLCAidmVydGV4VGV4dHVyZUNvb3JkaW5hdGVzRGF0YSIsICJnZXRWZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZXNEYXRhIiwgImJpbmRCdWZmZXJzIiwgInZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uIiwgImdldFZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uIiwgInZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24iLCAiZ2V0VmVydGV4UG9zaXRpb25BdHRyaWJ1dGVMb2NhdGlvbiIsICJ1c2VUZXh0dXJlIiwgImluZGV4IiwgInVuaWZvcm1Mb2NhdGlvbnMiLCAiZ2V0VW5pZm9ybUxvY2F0aW9ucyIsICJzYW1wbGVyVW5pZm9ybUxvY2F0aW9uIiwgImdldFNhbXBsZXJVbmlmb3JtTG9jYXRpb24iLCAic2FtcGxlclVuaWZvcm1Mb2NhdGlvbkludGVnZXJWYWx1ZSIsICJzZXRVbmlmb3JtTG9jYXRpb25JbnRlZ2VyVmFsdWUiLCAiZnJvbU5vdGhpbmciLCAiQ2xhc3MiLCAicmVtYWluaW5nQXJndW1lbnRzIiwgImZhY2V0cyIsICJwcm9ncmFtIiwgImNyZWF0ZVByb2dyYW0iLCAidmVydGV4U2hhZGVyU291cmNlIiwgImZyYWdtZW50U2hhZGVyU291cmNlIiwgInRleHR1cmVSZW5kZXJlckRhdGEiLCAiVGV4dHVyZVJlbmRlcmVyRGF0YSIsICJ0ZXh0dXJlUmVuZGVyZXJCdWZmZXJzIiwgIlRleHR1cmVSZW5kZXJlckJ1ZmZlcnMiLCAidGV4dHVyZVVuaWZvcm1Mb2NhdGlvbnMiLCAiVGV4dHVyZVVuaWZvcm1Mb2NhdGlvbnMiLCAiZnJvbVByb2dyYW0iLCAidGV4dHVyZUF0dHJpYnV0ZUxvY2F0aW9ucyIsICJUZXh0dXJlQXR0cmlidXRlTG9jYXRpb25zIiwgInRleHR1cmVSZW5kZXJlciIsICJlbmFibGVBbmlzb3Ryb3BpY0ZpbHRlcmluZyIsICJJbWFnZXNUZXh0dXJlUmVuZGVyZXIiLCAiVGV4dHVyZVJlbmRlcmVyIiwgImZhY2V0cyIsICJwcm9ncmFtIiwgInJlbmRlcmVyRGF0YSIsICJyZW5kZXJlckJ1ZmZlcnMiLCAidW5pZm9ybUxvY2F0aW9ucyIsICJhdHRyaWJ1dGVMb2NhdGlvbnMiLCAiaW1hZ2VOYW1lcyIsICJmYWNldHNNYXAiLCAib2Zmc2V0cyIsICJhZGRGYWNldHMiLCAidGV4dHVyZWRGYWNldHMiLCAidGV4dHVyZWRGYWNldHNMZW5ndGgiLCAibGVuZ3RoIiwgImZpcnN0VGV4dHVyZWRGYWNldCIsICJmaXJzdCIsICJ0ZXh0dXJlZEZhY2V0IiwgImltYWdlTmFtZSIsICJnZXRJbWFnZU5hbWUiLCAiYWRkIiwgImNyZWF0ZUJ1ZmZlcnMiLCAiY2FudmFzIiwgInZlcnRleEluZGV4ZXMiLCAidmVydGV4Tm9ybWFscyIsICJ2ZXJ0ZXhQb3NpdGlvbnMiLCAidmVydGV4VGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMiLCAiaW5kZXgiLCAiZm9yRWFjaCIsICJmYWNldCIsICJmYWNldFZlcnRleEluZGV4ZXMiLCAiZ2V0VmVydGV4SW5kZXhlcyIsICJmYWNldFZlcnRleE5vcm1hbHMiLCAiZ2V0VmVydGV4Tm9ybWFscyIsICJmYWNldFZlcnRleFBvc2l0aW9ucyIsICJnZXRWZXJ0ZXhQb3NpdGlvbnMiLCAidGV4dHVyZWRGYWNldFRleHR1cmVDb29yZGluYXRlVHVwbGVzIiwgImdldFRleHR1cmVDb29yZGluYXRlVHVwbGVzIiwgInRleHR1cmVkRmFjZXRWZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyIsICJvZmZzZXQiLCAicHVzaCIsICJnZXRSZW5kZXJlckRhdGEiLCAiYWRkVmVydGV4SW5kZXhlcyIsICJhZGRWZXJ0ZXhOb3JtYWxzIiwgImFkZFZlcnRleFBvc2l0aW9ucyIsICJhZGRWZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyIsICJyZW5kZXIiLCAib2Zmc2V0c01hdHJpeCIsICJub3JtYWxzTWF0cml4IiwgInBvc2l0aW9uTWF0cml4IiwgInJvdGF0aW9uc01hdHJpeCIsICJwcm9qZWN0aW9uTWF0cml4IiwgImdldFByb2dyYW0iLCAidXNlUHJvZ3JhbSIsICJiaW5kQnVmZmVycyIsICJyZW5kZXJlciIsICJzdGFydCIsICJmaW5pc2giLCAidXNlVGV4dHVyZSIsICJkcmF3RWxlbWVudHMiLCAiZnJvbUltYWdlc0ltYWdlTmFtZXNBbmRJbWFnZVRpbGluZyIsICJpbWFnZXMiLCAiaW1hZ2VUaWxpbmciLCAiaW1hZ2UiLCAicmVwZWF0IiwgImNyZWF0ZVRleHR1cmUiLCAiaW1hZ2VzVGV4dHVyZVJlbmRlcmVyIiwgImZyb21Ob3RoaW5nIiwgIkltYWdlTWFwVGV4dHVyZVJlbmRlcmVyIiwgIlRleHR1cmVSZW5kZXJlciIsICJmYWNldHMiLCAicHJvZ3JhbSIsICJyZW5kZXJlckRhdGEiLCAicmVuZGVyZXJCdWZmZXJzIiwgInVuaWZvcm1Mb2NhdGlvbnMiLCAiYXR0cmlidXRlTG9jYXRpb25zIiwgImltYWdlTWFwSlNPTiIsICJjcmVhdGVCdWZmZXJzIiwgImNhbnZhcyIsICJnZXRGYWNldHMiLCAidmVydGV4SW5kZXhlcyIsICJ2ZXJ0ZXhOb3JtYWxzIiwgInZlcnRleFBvc2l0aW9ucyIsICJ2ZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyIsICJmb3JFYWNoIiwgImZhY2V0IiwgImluZGV4IiwgInRleHR1cmVkRmFjZXQiLCAiZmFjZXRWZXJ0ZXhJbmRleGVzIiwgImdldFZlcnRleEluZGV4ZXMiLCAiZmFjZXRWZXJ0ZXhOb3JtYWxzIiwgImdldFZlcnRleE5vcm1hbHMiLCAiZmFjZXRWZXJ0ZXhQb3NpdGlvbnMiLCAiZ2V0VmVydGV4UG9zaXRpb25zIiwgIm1hcHBlZFRleHR1cmVDb29yZGluYXRlVHVwbGVzIiwgImdldE1hcHBlZFRleHR1cmVDb29yZGluYXRlVHVwbGVzIiwgInRleHR1cmVkRmFjZXRWZXJ0ZXhUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyIsICJhZGQiLCAiZ2V0UmVuZGVyZXJEYXRhIiwgImFkZFZlcnRleEluZGV4ZXMiLCAiYWRkVmVydGV4Tm9ybWFscyIsICJhZGRWZXJ0ZXhQb3NpdGlvbnMiLCAiYWRkVmVydGV4VGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMiLCAiYmluZEJ1ZmZlcnMiLCAiZ2V0UmVuZGVyZXJCdWZmZXJzIiwgInZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uIiwgImdldFZlcnRleE5vcm1hbEF0dHJpYnV0ZUxvY2F0aW9uIiwgInZlcnRleFBvc2l0aW9uQXR0cmlidXRlTG9jYXRpb24iLCAiZ2V0VmVydGV4UG9zaXRpb25BdHRyaWJ1dGVMb2NhdGlvbiIsICJ0ZXh0dXJlQ29vcmRpbmF0ZUF0dHJpYnV0ZUxvY2F0aW9uIiwgImdldFRleHR1cmVDb29yZGluYXRlQXR0cmlidXRlTG9jYXRpb24iLCAidXNlVGV4dHVyZSIsICJnZXRVbmlmb3JtTG9jYXRpb25zIiwgInNhbXBsZXJVbmlmb3JtTG9jYXRpb24iLCAiZ2V0U2FtcGxlclVuaWZvcm1Mb2NhdGlvbiIsICJzYW1wbGVyVW5pZm9ybUxvY2F0aW9uSW50ZWdlclZhbHVlIiwgInNldFVuaWZvcm1Mb2NhdGlvbkludGVnZXJWYWx1ZSIsICJyZW5kZXIiLCAib2Zmc2V0c01hdHJpeCIsICJub3JtYWxzTWF0cml4IiwgInBvc2l0aW9uTWF0cml4IiwgInJvdGF0aW9uc01hdHJpeCIsICJwcm9qZWN0aW9uTWF0cml4IiwgImdldFByb2dyYW0iLCAidXNlUHJvZ3JhbSIsICJyZW5kZXJlciIsICJjb3VudCIsICJnZXRDb3VudCIsICJzdGFydCIsICJmaW5pc2giLCAiZHJhd0VsZW1lbnRzIiwgImZyb21JbWFnZU1hcEFuZEltYWdlTWFwSlNPTiIsICJpbWFnZU1hcCIsICJpbWFnZSIsICJyZXBlYXQiLCAiY3JlYXRlVGV4dHVyZSIsICJpbWFnZU1hcFRleHR1cmVSZW5kZXJlciIsICJmcm9tTm90aGluZyIsICJQYXJ0IiwgIkVsZW1lbnQiLCAiaW1hZ2VzIiwgImltYWdlTWFwIiwgImltYWdlTmFtZXMiLCAiaW1hZ2VUaWxpbmciLCAiaW1hZ2VNYXBKU09OIiwgImNvbG91clJlbmRlcmVyIiwgInRleHR1cmVSZW5kZXJlciIsICJpbml0aWFsaXNlIiwgImNhbnZhcyIsICJtYXJnaW5PZkVycm9yIiwgIkNvbG91clJlbmRlcmVyIiwgImZyb21Ob3RoaW5nIiwgImNoaWxkRWxlbWVudHMiLCAiZ2V0Q2hpbGRFbGVtZW50cyIsICJtYXNrcyIsICJlbGVtZW50c0Zyb21DaGlsZEVsZW1lbnRzIiwgIk1hc2siLCAiaW1hZ2VzVGV4dHVyZVJlbmRlcmVyIiwgIkltYWdlc1RleHR1cmVSZW5kZXJlciIsICJmcm9tSW1hZ2VzSW1hZ2VOYW1lc0FuZEltYWdlVGlsaW5nIiwgImltYWdlTWFwVGV4dHVyZVJlbmRlcmVyIiwgIkltYWdlTWFwVGV4dHVyZVJlbmRlcmVyIiwgImZyb21JbWFnZU1hcEFuZEltYWdlTWFwSlNPTiIsICJmb3JFYWNoIiwgImNoaWxkRWxlbWVudCIsICJjcmVhdGVGYWNldHMiLCAibWFza0ZhY2V0cyIsICJhZGRGYWNldHMiLCAiY3JlYXRlQnVmZmVycyIsICJyZW5kZXIiLCAib2Zmc2V0c01hdHJpeCIsICJub3JtYWxzTWF0cml4IiwgInBvc2l0aW9uTWF0cml4IiwgInJvdGF0aW9uc01hdHJpeCIsICJwcm9qZWN0aW9uTWF0cml4IiwgImZyb21Qcm9wZXJ0aWVzIiwgInByb3BlcnRpZXMiLCAicGFydCIsICJDYW1lcmEiLCAiRWxlbWVudCIsICJ6RmFyIiwgInpOZWFyIiwgImZpZWxkT2ZWaWV3IiwgImdldFpGYXIiLCAiZ2V0Wk5lYXIiLCAiZ2V0RmllbGRPZlZpZXciLCAiZnJvbVByb3BlcnRpZXMiLCAiQ2xhc3MiLCAicHJvcGVydGllcyIsICJyZW1haW5pbmdBcmd1bWVudHMiLCAiREVGQVVMVF9GSUVMRF9PRl9WSUVXIiwgIkRFR1JFRVNfVE9fUkFESUFOU19NVUxUSVBMSUVSIiwgIkRFRkFVTFRfWl9GQVIiLCAiREVGQVVMVF9aX05FQVIiLCAiY2FtZXJhIiwgIktFWURPV05fRVZFTlRfVFlQRSIsICJLRVlVUF9FVkVOVF9UWVBFIiwgIk1PVVNFRE9XTl9FVkVOVF9UWVBFIiwgIk1PVVNFTU9WRV9FVkVOVF9UWVBFIiwgIk1PVVNFVVBfRVZFTlRfVFlQRSIsICJXSEVFTF9FVkVOVF9UWVBFIiwgIktleUV2ZW50cyIsICJFU0NBUEVfS0VZX0NPREUiLCAiU0hJRlRfS0VZX0NPREUiLCAia2V5Q29kZXMiLCAiaGFuZGxlcnMiLCAic2hpZnRLZXlEb3duIiwgImdldEhhbmRsZXJzIiwgImlzU2hpZnRLZXlEb3duIiwgImtleVVwRXZlbnRMaXN0ZW5lciIsICJldmVudCIsICJrZXlDb2RlIiwgImZvckVhY2giLCAiaGFuZGxlciIsICJrZXlEb3duRXZlbnRMaXN0ZW5lciIsICJhZGRTaGlmdEtleUhhbmRsZXIiLCAic2hpZnRLZXlIYW5kbGVyIiwgInB1c2giLCAiYWRkRXNjYXBlS2V5RG93bkhhbmRsZXIiLCAiZXNjYXBlS2V5RG93bkhhbmRsZXIiLCAiZG9jdW1lbnRET01FbGVtZW50IiwgImRvY3VtZW50IiwgImRvY3VtZW50RWxlbWVudCIsICJhZGRFdmVudExpc3RlbmVyIiwgIktFWURPV05fRVZFTlRfVFlQRSIsICJpbml0aWFsaXNlIiwgIktFWVVQX0VWRU5UX1RZUEUiLCAiZnJvbU5vdGhpbmciLCAia2V5RXZlbnRzIiwgIk1vdXNlRXZlbnRzIiwgImhhbmRsZXJzTWFwIiwgIm1vdXNlRG93biIsICJ3aGVlbEV2ZW50TGlzdGVuZXIiLCAiZXZlbnQiLCAiaGFuZGxlcnMiLCAiV0hFRUxfRVZFTlRfVFlQRSIsICJtb3VzZVdoZWVsRGVsdGEiLCAibW91c2VXaGVlbERlbHRhRnJvbUV2ZW50IiwgImZvckVhY2giLCAiaGFuZGxlciIsICJwcmV2ZW50RGVmYXVsdCIsICJtb3VzZUV2ZW50TGlzdGVuZXIiLCAiZXZlbnRUeXBlIiwgIm1vdXNlQ29vcmRpbmF0ZXMiLCAibW91c2VDb29yZGluYXRlc0Zyb21FdmVudCIsICJtb3VzZVVwRXZlbnRMaXN0ZW5lciIsICJNT1VTRVVQX0VWRU5UX1RZUEUiLCAibW91c2VEb3duRXZlbnRMaXN0ZW5lciIsICJNT1VTRURPV05fRVZFTlRfVFlQRSIsICJtb3VzZU1vdmVFdmVudExpc3RlbmVyIiwgIk1PVVNFTU9WRV9FVkVOVF9UWVBFIiwgImFkZE1vdXNlVXBIYW5kbGVyIiwgIm1vdXNlVXBIYW5kbGVyIiwgIm1vdXNlVXBIYW5kbGVycyIsICJwdXNoIiwgImFkZE1vdXNlRG93bkhhbmRsZXIiLCAibW91c2VEb3duSGFuZGxlciIsICJtb3VzZURvd25IYW5kbGVycyIsICJhZGRNb3VzZU1vdmVIYW5kbGVyIiwgIm1vdXNlTW92ZUhhbmRsZXIiLCAibW91c2VNb3ZlSGFuZGxlcnMiLCAiYWRkTW91c2VXaGVlbEhhbmRsZXIiLCAibW91c2VXaGVlbEhhbmRsZXIiLCAibW91c2VXaGVlbEhhbmRsZXJzIiwgImluaXRpYWxpc2UiLCAiY2FudmFzIiwgImNhbnZhc0RPTUVsZW1lbnQiLCAiZ2V0RE9NRWxlbWVudCIsICJhZGRFdmVudExpc3RlbmVyIiwgImZyb21Ob3RoaW5nIiwgIm1vdXNlRXZlbnRzIiwgIndoZWVsRGVsdGEiLCAiTWF0aCIsICJtYXgiLCAibWluIiwgInRhcmdldCIsICJjbGllbnRYIiwgImNsaWVudFkiLCAiYm91bmRpbmdDbGllbnRSZWN0IiwgImdldEJvdW5kaW5nQ2xpZW50UmVjdCIsICJ0b3AiLCAibGVmdCIsICJVc2VySW5wdXQiLCAiaGFuZGxlcnMiLCAia2V5RXZlbnRzIiwgIm1vdXNlRXZlbnRzIiwgIm1vdXNlQ29vcmRpbmF0ZXMiLCAicHJldmlvdXNNb3VzZUNvb3JkaW5hdGVzIiwgIm1vdXNlTW92ZUhhbmRsZXIiLCAibW91c2VEb3duIiwgImNhbnZhcyIsICJtb3VzZVdoZWVsRGVsdGEiLCAic2hpZnRLZXlEb3duIiwgImlzU2hpZnRLZXlEb3duIiwgInJlbGF0aXZlTW91c2VDb29yZGluYXRlcyIsICJzdWJ0cmFjdDIiLCAiZm9yRWFjaCIsICJoYW5kbGVyIiwgIm1vdXNlV2hlZWxIYW5kbGVyIiwgInplcm8yIiwgImFkZFVzZXJJbnB1dEhhbmRsZXIiLCAidXNlcklucHV0SGFuZGxlciIsICJwdXNoIiwgImFkZEVzY2FwZUtleURvd25IYW5kbGVyIiwgImVzY2FwZUtleURvd25IYW5kbGVyIiwgImluaXRpYWxpc2UiLCAiYmluZCIsICJhZGRNb3VzZU1vdmVIYW5kbGVyIiwgImFkZE1vdXNlV2hlZWxIYW5kbGVyIiwgImZyb21Ob3RoaW5nIiwgIktleUV2ZW50cyIsICJNb3VzZUV2ZW50cyIsICJ1c2VySW5wdXQiLCAiU2NlbmUiLCAiRWxlbWVudCIsICJwYXJ0cyIsICJjYW1lcmEiLCAiY2FudmFzIiwgImNvbG91ciIsICJnZXRQYXJ0cyIsICJnZXRDYW1lcmEiLCAiZ2V0Q2FudmFzIiwgImdldENvbG91ciIsICJlc2NhcGVLZXlEb3duSGFuZGxlciIsICJyZXNldCIsICJ3aW5kb3dSZXNpemVIYW5kbGVyIiwgImNsaWVudFdpZHRoIiwgImdldENsaWVudFdpZHRoIiwgImNsaWVudEhlaWdodCIsICJnZXRDbGllbnRIZWlnaHQiLCAid2lkdGgiLCAiaGVpZ2h0IiwgInJlc2l6ZSIsICJyZWxhdGl2ZU1vdXNlQ29vcmRpbmF0ZXMiLCAiemVybzIiLCAibW91c2VXaGVlbERlbHRhIiwgInNoaWZ0S2V5RG93biIsICJ1c2VySW5wdXRIYW5kbGVyIiwgInJlbmRlciIsICJiaW5kIiwgInVwZGF0ZSIsICJpbml0aWFsaXNlIiwgIm1hcmdpbk9mRXJyb3IiLCAidXNlcklucHV0IiwgIlVzZXJJbnB1dCIsICJmcm9tTm90aGluZyIsICJmb3JFYWNoIiwgInBhcnQiLCAiYWRkVXNlcklucHV0SGFuZGxlciIsICJhZGRFc2NhcGVLZXlEb3duSGFuZGxlciIsICJ3aW5kb3ciLCAib25yZXNpemUiLCAib2Zmc2V0c01hdHJpeCIsICJub3JtYWxzTWF0cml4IiwgInBvc2l0aW9uTWF0cml4IiwgInJvdGF0aW9uc01hdHJpeCIsICJwcm9qZWN0aW9uTWF0cml4IiwgImNsZWFyIiwgImZyb21Qcm9wZXJ0aWVzIiwgInByb3BlcnRpZXMiLCAiY2hpbGRFbGVtZW50cyIsICJiYWNrZ3JvdW5kQ29sb3VyIiwgIkRFRkFVTFRfQkFDS0dST1VORF9DT0xPVVIiLCAiZWxlbWVudHNGcm9tQ2hpbGRFbGVtZW50cyIsICJQYXJ0IiwgImVsZW1lbnRGcm9tQ2hpbGRFbGVtZW50cyIsICJDYW1lcmEiLCAic2NlbmUiLCAiREVGQVVMVF9NQVJHSU5fT0ZfRVJST1IiLCAicmVsYXRpdmVPZmZzZXRzRnJvbUFuZ2xlc0FuZERpcmVjdGlvbnMiLCAiYW5nbGVzIiwgImRpcmVjdGlvbnMiLCAicmVmbGVjdDMiLCAicmV2ZXJzZU9yZGVyIiwgInJvdGF0aW9uc01hdHJpeCIsICJyb3RhdGlvbnNNYXRyaXhGcm9tQW5nbGVzIiwgInJlbGF0aXZlT2Zmc2V0cyIsICJ0cmFuc2Zvcm00IiwgInRydW5jYXRlNCIsICJQYW4iLCAib2Zmc2V0cyIsICJtb3VzZVdoZWVsRGVsdGFNdWx0aXBsaWVyIiwgInJlbGF0aXZlTW91c2VDb29yZGluYXRlc011bHRpcGxpZXIiLCAiZ2V0T2Zmc2V0cyIsICJnZXREZWx0YU11bHRpcGxpZXIiLCAiZ2V0UmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzTXVsdGlwbGllciIsICJ1cGRhdGVPZmZzZXRzIiwgInJlbGF0aXZlTW91c2VDb29yZGluYXRlcyIsICJtb3VzZVdoZWVsRGVsdGEiLCAiYW5nbGVzIiwgInNjYWxlMiIsICJzY2FsZWRSZWZsZWN0ZWRSZWxhdGl2ZU1vdXNlQ29vcmRpbmF0ZXMiLCAicmVmbGVjdDIiLCAiZGlyZWN0aW9ucyIsICJyZWxhdGl2ZU9mZnNldHMiLCAicmVsYXRpdmVPZmZzZXRzRnJvbUFuZ2xlc0FuZERpcmVjdGlvbnMiLCAiYWRkMyIsICJmcm9tSW5pdGlhbE9mZnNldHNNb3VzZVNlbnNpdGl2aXR5QW5kTW91c2VXaGVlbFNlbnNpdGl2aXR5IiwgImluaXRpYWxPZmZzZXRzIiwgIm1vdXNlU2Vuc2l0aXZpdHkiLCAibW91c2VXaGVlbFNlbnNpdGl2aXR5IiwgIk1PVVNFX1dIRUVMX0RFTFRBX01VTFRJUExJRVIiLCAiUkVMQVRJVkVfTU9VU0VfQ09PUkRJTkFURVNfTVVMVElQTElFUiIsICJwYW4iLCAiVGlsdCIsICJhbmdsZXMiLCAiY2xvY2t3aXNlIiwgImdldEFuZ2xlcyIsICJpc0Nsb2Nrd2lzZSIsICJ1cGRhdGVBbmdsZXMiLCAicmVsYXRpdmVNb3VzZUNvb3JkaW5hdGVzIiwgInNjYWxlMiIsICJBTkdMRVNfTVVMVElQTElFUiIsICJtdWx0aXBsaWVyIiwgIm1hdHJpeCIsICJyZWxhdGl2ZUFuZ2xlcyIsICJ0cmFuc2Zvcm0zIiwgImFkZDMiLCAiZnJvbUluaXRpYWxBbmdsZXMiLCAiaW5pdGlhbEFuZ2xlcyIsICJ0aWx0IiwgImZyb21Jbml0aWFsQW5nbGVzQW5kQ2xvY2t3aXNlIiwgImdldEpTT04iLCAicmVtb3ZlSlNPTiIsICJzZXRKU09OIiwgImtleSIsICJqc29uIiwgInZhbHVlIiwgImdldCIsICJqc29uU3RyaW5nIiwgIkpTT04iLCAicGFyc2UiLCAic3RyaW5naWZ5IiwgInNldCIsICJyZW1vdmUiLCAia2F5IiwgImxvY2FsU3RvcmFnZSIsICJnZXRJdGVtIiwgInNldEl0ZW0iLCAicmVtb3ZlSXRlbSIsICJHYW1pbmdDYW1lcmEiLCAiQ2FtZXJhIiwgInpGYXIiLCAiek5lYXIiLCAiZmllbGRPZlZpZXciLCAicGFuIiwgInRpbHQiLCAicGVyc2lzdCIsICJnZXRQYW4iLCAiZ2V0VGlsdCIsICJkb2VzUGVyc2lzdCIsICJyZXNldCIsICJrZXkiLCAiR0FNSU5HX0NBTUVSQSIsICJyZW1vdmVKU09OIiwgInBhbkZyb21Qcm9wZXJ0aWVzIiwgInByb3BlcnRpZXMiLCAidGlsdEZyb21Qcm9wZXJ0aWVzIiwgInVwZGF0ZSIsICJyZWxhdGl2ZU1vdXNlQ29vcmRpbmF0ZXMiLCAibW91c2VXaGVlbERlbHRhIiwgInNoaWZ0S2V5RG93biIsICJjYW52YXMiLCAicmVuZGVyIiwgIm1vdXNlV2hlZWxNb3ZlZCIsICJhbmdsZXMiLCAiZ2V0QW5nbGVzIiwgInVwZGF0ZU9mZnNldHMiLCAidXBkYXRlQW5nbGVzIiwgImNhbWVyYSIsICJvZmZzZXRzIiwgImdldE9mZnNldHMiLCAianNvbiIsICJzZXRKU09OIiwgIm9mZnNldHNNYXRyaXgiLCAib2Zmc2V0c01hdHJpeEZyb21PZmZzZXRzIiwgInBvc2l0aW9uTWF0cml4IiwgInBvc2l0aW9uTWF0cml4RnJvbU5vdGhpbmciLCAicm90YXRpb25zTWF0cml4IiwgInJvdGF0aW9uc01hdHJpeEZyb21BbmdsZXMiLCAicHJvamVjdGlvbk1hdHJpeCIsICJwcm9qZWN0aW9uTWF0cml4RnJvbUNhbWVyYUFuZENhbnZhcyIsICJub3JtYWxzTWF0cml4IiwgIm5vcm1hbHNNYXRyaXhGcm9tUm90YXRpb25zTWF0cml4IiwgImZyb21Qcm9wZXJ0aWVzIiwgIkRFRkFVTFRfUEVSU0lTVCIsICJnYW1pbmdDYW1lcmEiLCAibW91c2VTZW5zaXRpdml0eSIsICJERUZBVUxUX01PVVNFX1NFTlNJVElWSVRZIiwgIm1vdXNlV2hlZWxTZW5zaXRpdml0eSIsICJERUZBVUxUX01PVVNFX1dIRUVMX1NFTlNJVElWSVRZIiwgImluaXRpYWxQb3NpdGlvbiIsICJERUZBVUxUX0lOSVRJQUxfUE9TSVRJT04iLCAiaW5pdGlhbE9mZnNldHMiLCAic2NhbGUzIiwgIklOVkVSVF9NVUxUSVBMSUVSIiwgImdldEpTT04iLCAiUGFuIiwgImZyb21Jbml0aWFsT2Zmc2V0c01vdXNlU2Vuc2l0aXZpdHlBbmRNb3VzZVdoZWVsU2Vuc2l0aXZpdHkiLCAiaW5pdGlhbEFuZ2xlcyIsICJERUZBVUxUX0lOSVRJQUxfQU5HTEVTIiwgInNjYWxlMiIsICJERUdSRUVTX1RPX1JBRElBTlNfTVVMVElQTElFUiIsICJjbG9ja3dpc2UiLCAiVGlsdCIsICJmcm9tSW5pdGlhbEFuZ2xlc0FuZENsb2Nrd2lzZSIsICJab29tIiwgImRpc3RhbmNlIiwgIm1pbmltdW1EaXN0YW5jZSIsICJtb3VzZVdoZWVsRGVsdGFNdWx0aXBsaWVyIiwgImdldERpc3RhbmNlIiwgImdldE1pbmltdW1EaXN0YW5jZSIsICJnZXREZWx0YU11bHRpcGxpZXIiLCAidXBkYXRlRGlzdGFuY2UiLCAibW91c2VXaGVlbERlbHRhIiwgIk1hdGgiLCAibWF4IiwgImZyb21Jbml0aWFsRGlzdGFuY2VBbmRNb3VzZVdoZWVsU2Vuc2l0aXZpdHkiLCAiaW5pdGlhbERpc3RhbmNlIiwgIm1vdXNlV2hlZWxTZW5zaXRpdml0eSIsICJNSU5JTVVNX0RJU1RBTkNFIiwgIk1PVVNFX1dIRUVMX0RFTFRBX01VTFRJUExJRVIiLCAiem9vbSIsICJEZXNpZ25DYW1lcmEiLCAiQ2FtZXJhIiwgInpGYXIiLCAiek5lYXIiLCAiZmllbGRPZlZpZXciLCAicGFuIiwgInRpbHQiLCAiem9vbSIsICJwZXJzaXN0IiwgImdldFBhbiIsICJnZXRUaWx0IiwgImdldFpvb20iLCAiZG9lc1BlcnNpc3QiLCAicmVzZXQiLCAia2V5IiwgIkRFU0lHTl9DQU1FUkEiLCAicmVtb3ZlSlNPTiIsICJwYW5Gcm9tUHJvcGVydGllcyIsICJwcm9wZXJ0aWVzIiwgInRpbHRGcm9tUHJvcGVydGllcyIsICJ6b29tRnJvbVByb3BlcnRpZXMiLCAidXBkYXRlIiwgInJlbGF0aXZlTW91c2VDb29yZGluYXRlcyIsICJtb3VzZVdoZWVsRGVsdGEiLCAic2hpZnRLZXlEb3duIiwgImNhbnZhcyIsICJyZW5kZXIiLCAibW91c2VXaGVlbE1vdmVkIiwgImFuZ2xlcyIsICJnZXRBbmdsZXMiLCAidXBkYXRlT2Zmc2V0cyIsICJ1cGRhdGVEaXN0YW5jZSIsICJ1cGRhdGVBbmdsZXMiLCAiY2FtZXJhIiwgIm9mZnNldHMiLCAiZ2V0T2Zmc2V0cyIsICJkaXN0YW5jZSIsICJnZXREaXN0YW5jZSIsICJqc29uIiwgInNldEpTT04iLCAib2Zmc2V0c01hdHJpeCIsICJvZmZzZXRzTWF0cml4RnJvbU9mZnNldHMiLCAicG9zaXRpb25NYXRyaXgiLCAicG9zaXRpb25NYXRyaXhGcm9tRGlzdGFuY2UiLCAicm90YXRpb25zTWF0cml4IiwgInJvdGF0aW9uc01hdHJpeEZyb21BbmdsZXMiLCAicHJvamVjdGlvbk1hdHJpeCIsICJwcm9qZWN0aW9uTWF0cml4RnJvbUNhbWVyYUFuZENhbnZhcyIsICJub3JtYWxzTWF0cml4IiwgIm5vcm1hbHNNYXRyaXhGcm9tUm90YXRpb25zTWF0cml4IiwgImZyb21Qcm9wZXJ0aWVzIiwgIkRFRkFVTFRfUEVSU0lTVCIsICJkZXNpZ25DYW1lcmEiLCAibW91c2VTZW5zaXRpdml0eSIsICJERUZBVUxUX01PVVNFX1NFTlNJVElWSVRZIiwgIm1vdXNlV2hlZWxTZW5zaXRpdml0eSIsICJERUZBVUxUX01PVVNFX1dIRUVMX1NFTlNJVElWSVRZIiwgImluaXRpYWxPZmZzZXRzIiwgIkRFRkFVTFRfSU5JVElBTF9PRkZTRVRTIiwgImdldEpTT04iLCAiUGFuIiwgImZyb21Jbml0aWFsT2Zmc2V0c01vdXNlU2Vuc2l0aXZpdHlBbmRNb3VzZVdoZWVsU2Vuc2l0aXZpdHkiLCAiaW5pdGlhbEFuZ2xlcyIsICJERUZBVUxUX0lOSVRJQUxfQU5HTEVTIiwgInNjYWxlMiIsICJERUdSRUVTX1RPX1JBRElBTlNfTVVMVElQTElFUiIsICJUaWx0IiwgImZyb21Jbml0aWFsQW5nbGVzIiwgImluaXRpYWxEaXN0YW5jZSIsICJERUZBVUxUX0lOSVRJQUxfRElTVEFOQ0UiLCAiWm9vbSIsICJmcm9tSW5pdGlhbERpc3RhbmNlQW5kTW91c2VXaGVlbFNlbnNpdGl2aXR5IiwgInByZWxvYWRJbWFnZU1hcCIsICJwcmVsb2FkSW1hZ2VzIiwgImZvckVhY2giLCAiYXN5bmNocm9ub3VzVXRpbGl0aWVzIiwgImhvc3QiLCAiaW1hZ2VOYW1lcyIsICJpbWFnZURpcmVjdG9yeVVSSSIsICJjYWxsYmFjayIsICJpbWFnZXMiLCAiY29udGV4dCIsICJpbWFnZU5hbWUiLCAibmV4dCIsICJkb25lIiwgInNyYyIsICJpbWFnZSIsICJJbWFnZSIsICJjcm9zc09yaWdpbiIsICJBTk9OWU1PVVMiLCAiT2JqZWN0IiwgImFzc2lnbiIsICJvbmxvYWQiLCAicHVzaCIsICJpbWFnZU1hcFVSSSIsICJpbWFnZU1hcEpTT04iLCAiaW1hZ2VNYXAiLCAiZXZlbnQiLCAiTm9ybWFsIiwgImV4dGVudCIsICJnZXRFeHRlbnQiLCAiY2xvbmUiLCAiY2xvbmVFeHRlbnQiLCAibm9ybWFsIiwgImZyb21WZXJ0aWNlcyIsICJ2ZXJ0aWNlcyIsICJmaXJzdFZlcnRleCIsICJmaXJzdCIsICJzZWNvbmRWZXJ0ZXgiLCAic2Vjb25kIiwgInRoaXJkVmVydGV4IiwgInRoaXJkIiwgImZpcnN0UG9zaXRpb24iLCAiZ2V0UG9zaXRpb24iLCAic2Vjb25kUG9zaXRpb24iLCAidGhpcmRQb3NpdGlvbiIsICJmaXJzdEV4dGVudCIsICJzdWJ0cmFjdDMiLCAic2Vjb25kRXh0ZW50IiwgIm5vcm1hbGlzZTMiLCAiY3Jvc3MzIiwgInNsaWNlIiwgIlZlcnRleCIsICJwb3NpdGlvbiIsICJnZXRQb3NpdGlvbiIsICJyb3RhdGUiLCAicm90YXRpb25RdWF0ZXJuaW9uIiwgInJvdGF0ZVBvc2l0aW9uIiwgImFwcGx5VHJhbnNmb3JtIiwgInRyYW5zZm9ybSIsICJjbG9uZSIsICJzbGljZSIsICJ2ZXJ0ZXgiLCAiZnJvbVBvc2l0aW9uIiwgImZyb21Db29yZGluYXRlVHVwbGUiLCAiY29vcmRpbmF0ZVR1cGxlIiwgImNhbGN1bGF0ZUFyZWEiLCAiY2FsY3VsYXRlRWRnZXMiLCAiY2FsY3VsYXRlTm9ybWFsIiwgImNsb25lRWRnZXMiLCAiY2xvbmVOb3JtYWwiLCAiY2xvbmVWZXJ0aWNlcyIsICJlZGdlcyIsICJtYXAiLCAiZWRnZSIsICJjbG9uZSIsICJub3JtYWwiLCAidmVydGljZXMiLCAidmVydGV4IiwgIkVkZ2UiLCAiaW5kZXgiLCAic3RhcnRJbmRleCIsICJlbmRJbmRleCIsICJWRVJUSUNFU19MRU5HVEgiLCAic3RhcnRWZXJ0ZXgiLCAiZW5kVmVydGV4IiwgImZyb21TdGFydFZlcnRleEFuZEVuZFZlcnRleCIsICJOb3JtYWwiLCAiZnJvbVZlcnRpY2VzIiwgImZpcnN0VmVydGV4IiwgImZpcnN0IiwgInNlY29uZFZlcnRleCIsICJzZWNvbmQiLCAidGhpcmRWZXJ0ZXgiLCAidGhpcmQiLCAiZmlyc3RWZXJ0ZXhQb3NpdGlvbiIsICJnZXRQb3NpdGlvbiIsICJzZWNvbmRWZXJ0ZXhQb3NpdGlvbiIsICJ0aGlyZFZlcnRleFBvc2l0aW9uIiwgImZpcnN0RXh0ZW50IiwgInN1YnRyYWN0MyIsICJzZWNvbmRFeHRlbnQiLCAiYXJlYSIsICJsZW5ndGgzIiwgImNyb3NzMyIsICJyZXF1aXJlX2ZhY2V0IiwgIkZhY2V0IiwgInZlcnRpY2VzIiwgIm5vcm1hbCIsICJlZGdlcyIsICJnZXRWZXJ0aWNlcyIsICJnZXROb3JtYWwiLCAiZ2V0RWRnZXMiLCAiZ2V0VmVydGV4UG9zaXRpb25zIiwgInZlcnRleFBvc2l0aW9ucyIsICJtYXAiLCAidmVydGV4IiwgInZlcnRleFBvc2l0aW9uIiwgImdldFBvc2l0aW9uIiwgImdldFZlcnRleE5vcm1hbHMiLCAibm9ybWFsRXh0ZW50IiwgImdldEV4dGVudCIsICJ2ZXJ0ZXhOb3JtYWwiLCAidmVydGV4Tm9ybWFscyIsICJnZXRWZXJ0ZXhJbmRleGVzIiwgImluZGV4IiwgInZlcnRleEluZGV4IiwgInZlcnRleEluZGV4ZXMiLCAiaXNNYXNrZWQiLCAibWFza2luZ0ZhY2V0IiwgIm1hc2tpbmdFZGdlcyIsICJnZXRNYXNraW5nRWRnZXMiLCAibWlkUG9pbnRQb3NpdGlvbiIsICJjYWxjdWxhdGVNaWRQb2ludFBvc2l0aW9uIiwgIm1pZFBvaW50UG9zaXRpb25Ub09uZVNpZGVPZk1hc2tpbmdFZGdlcyIsICJpc01pZFBvaW50UG9zaXRpb25Ub09uZVNpZGVPZk1hc2tpbmdFZGdlcyIsICJtYXNrZWQiLCAicGVybXV0ZSIsICJwbGFjZXMiLCAiY2FsY3VsYXRlTm9ybWFsIiwgIk5vcm1hbCIsICJjYWxjdWxhdGVFZGdlcyIsICJFZGdlIiwgInJvdGF0ZSIsICJyb3RhdGlvblF1YXRlcm5pb24iLCAiZm9yRWFjaCIsICJhcHBseVRyYW5zZm9ybSIsICJ0cmFuc2Zvcm0iLCAic3BsaXRXaXRoSW50ZXJzZWN0aW9ucyIsICJpbnRlcnNlY3Rpb25zIiwgInNtYWxsZXJGYWNldHMiLCAibWFyZ2luT2ZFcnJvciIsICJub25OdWxsSW50ZXJzZWN0aW9ucyIsICJjYWxjdWxhdGVOb25OdWxsSW50ZXJzZWN0aW9ucyIsICJub25OdWxsSW50ZXJzZWN0aW9uc0xlbmd0aCIsICJsZW5ndGgiLCAic3BsaXRXaXRoVHdvTm9uTnVsbEludGVyc2VjdGlvbnMiLCAic3BsaXRXaXRoT25lTm9uTnVsbEludGVyc2VjdGlvbiIsICJzcGxpdFdpdGhOb05vbk51bGxJbnRlcnNlY3Rpb25zIiwgIm51bGxJbnRlcnNlY3Rpb25JbmRleCIsICJjYWxjdWxhdGVOdWxsSW50ZXJzZWN0aW9uSW5kZXgiLCAiVkVSVElDRVNfTEVOR1RIIiwgInNsaWNlIiwgInN0YXJ0VmVydGV4UG9zaXRpb25JbmRleGVzIiwgImVuZFZlcnRleFBvc2l0aW9uSW5kZXhlcyIsICJpbmRleFR1cGxlcyIsICJzcGxpdFdpdGhJbmRleFR1cGxlc0FuZEludGVyc2VjdGlvbnMiLCAibm9uTnVsbEludGVyc2VjdGlvbkluZGV4IiwgImNhbGN1bGF0ZU5vbk51bGxJbnRlcnNlY3Rpb25JbmRleCIsICJzbWFsbGVyRmFjZXQiLCAiZnJvbVZlcnRpY2VzQW5kTWFyZ2luT2ZFcnJvciIsICJwdXNoIiwgImludGVybWVkaWF0ZVZlcnRleFBvc2l0aW9ucyIsICJpbnRlcnNlY3Rpb24iLCAic3RhcnRWZXJ0ZXhQb3NpdGlvbkluZGV4IiwgImVuZFZlcnRleFBvc2l0aW9uSW5kZXgiLCAic3RhcnRWZXJ0ZXhQb3NpdGlvbiIsICJlbmRWZXJ0ZXhQb3NpdGlvbiIsICJpbnRlcm1lZGlhdGVWZXJ0ZXhQb3NpdGlvbiIsICJjYWxjdWxhdGVJbnRlcm1lZGlhdGVWZXJ0ZXhQb3NpdGlvbiIsICJhZGQiLCAiaW5kZXhUdXBsZSIsICJwb3NpdGlvbnMiLCAiaW5kZXhlcyIsICJmYWNldCIsICJzbWFsbGVyRmFjZXRGcm9tUG9zaXRpb25zSW5kZXhlc0ZhY2V0QW5kTWFyZ2luT2ZFcnJvciIsICJwb3NpdGlvbiIsICJWZXJ0ZXgiLCAiZnJvbVBvc2l0aW9uIiwgIkNvbG91cmVkRmFjZXQiLCAiRmFjZXQiLCAidmVydGljZXMiLCAibm9ybWFsIiwgImVkZ2VzIiwgInJnYmEiLCAiZ2V0VmVydGV4Q29sb3VycyIsICJ2ZXJ0ZXhDb2xvdXIiLCAidmVydGV4Q29sb3VycyIsICJmcm9tVmVydGljZXNBbmRNYXJnaW5PZkVycm9yIiwgIm1hcmdpbk9mRXJyb3IiLCAiY29sb3VyZWRGYWNldCIsICJhcmVhIiwgImNhbGN1bGF0ZUFyZWEiLCAiYXJlYUFwcHJveGltYXRlbHlFcXVhbFRvWmVybyIsICJpc0FwcHJveGltYXRlbHlFcXVhbFRvWmVybyIsICJjYWxjdWxhdGVOb3JtYWwiLCAiTm9ybWFsIiwgImNhbGN1bGF0ZUVkZ2VzIiwgIkVkZ2UiLCAiY2xvbmUiLCAiZ2V0VmVydGljZXMiLCAiZ2V0Tm9ybWFsIiwgImdldEVkZ2VzIiwgImNsb25lVmVydGljZXMiLCAiY2xvbmVOb3JtYWwiLCAiY2xvbmVFZGdlcyIsICJmcm9tQ29vcmRpbmF0ZVR1cGxlc0luZGV4VHVwbGVDb2xvdXJBbmRNYXJnaW5PZkVycm9yIiwgImNvb3JkaW5hdGVUdXBsZXMiLCAiaW5kZXhUdXBsZSIsICJjb2xvdXIiLCAidmVydGljZXNGcm9tQ29vcmRpbmF0ZVR1cGxlc0FuZEluZGV4VHVwbGUiLCAiVmVydGV4IiwgInJlcXVpcmVfY29sb3VyZWQiLCAiQ29sb3VyZWRDYW52YXNFbGVtZW50IiwgIkNhbnZhc0VsZW1lbnQiLCAibWFza1JlZmVyZW5jZSIsICJ0cmFuc2Zvcm0iLCAiZmFjZXRzIiwgIm1hc2tzIiwgImNvb3JkaW5hdGVzIiwgImluZGV4ZXMiLCAiY29sb3VyIiwgImNyZWF0ZUZhY2V0cyIsICJtYXJnaW5PZkVycm9yIiwgImluZGV4VHVwbGVzIiwgInJlZHVjZSIsICJpbmRleFR1cGxlIiwgImNvb3JkaW5hdGVUdXBsZXMiLCAiY29sb3VyZWRGYWNldCIsICJDb2xvdXJlZEZhY2V0IiwgImZyb21Db29yZGluYXRlVHVwbGVzSW5kZXhUdXBsZUNvbG91ckFuZE1hcmdpbk9mRXJyb3IiLCAiZmFjZXQiLCAicHVzaCIsICJzZXRGYWNldHMiLCAiYWRkRmFjZXRzIiwgImNvbG91clJlbmRlcmVyIiwgInRleHR1cmVSZW5kZXJlciIsICJnZXRGYWNldHMiLCAiZnJvbVByb3BlcnRpZXMiLCAiQ2xhc3MiLCAicHJvcGVydGllcyIsICJyZW1haW5pbmdBcmd1bWVudHMiLCAicmVxdWlyZV90ZXh0dXJlIiwgImNhbGN1bGF0ZUFkanVzdGVkVGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMiLCAiY2FsY3VsYXRlTWFwcGVkVGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMiLCAiY2xvbmVUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyIsICJ0ZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyIsICJtYXAiLCAidGV4dHVyZUNvb3JkaW5hdGVUdXBsZSIsICJzbGljZSIsICJleHRlbnQiLCAibGVmdCIsICJib3R0b20iLCAid2lkdGgiLCAiaGVpZ2h0IiwgIm1hcHBlZFRleHR1cmVDb29yZGluYXRlVHVwbGVzIiwgIm1hcHBlZFRleHR1cmVDb29yZGluYXRlVHVwbGUiLCAiYWRkMiIsICJtdWx0aXBseTIiLCAidmVydGljZXMiLCAibm9ybWFsIiwgInBhcmVudFZlcnRpY2VzIiwgImFyYml0cmFyeVJvdGF0aW9uUXVhdGVybmlvbiIsICJjYWxjdWxhdGVBcmJpdHJhcnlSb3RhdGlvblF1YXRlcm5pb24iLCAicm90YXRpb25RdWF0ZXJuaW9uIiwgInJvdGF0ZWRWZXJ0aWNlcyIsICJyb3RhdGVWZXJ0aWNlcyIsICJmaXJzdFZlcnRleCIsICJmaXJzdCIsICJzZWNvbmRWZXJ0ZXgiLCAic2Vjb25kIiwgInRoaXJkVmVydGV4IiwgInRoaXJkIiwgImZpcnN0UGFyZW50VmVydGV4IiwgInNlY29uZFBhcmVudFZlcnRleCIsICJ0aGlyZFBhcmVudFZlcnRleCIsICJmaXJzdFRleHR1cmVDb29yZGluYXRlVHVwbGUiLCAic2Vjb25kVGV4dHVyZUNvb3JkaW5hdGVUdXBsZSIsICJ0aGlyZFRleHR1cmVDb29yZGluYXRlVHVwbGUiLCAiZmlyc3RWZXJ0ZXhQb3NpdGlvbiIsICJnZXRQb3NpdGlvbiIsICJzZWNvbmRWZXJ0ZXhQb3NpdGlvbiIsICJ0aGlyZFZlcnRleFBvc2l0aW9uIiwgImZpcnN0UGFyZW50VmVydGV4UG9zaXRpb24iLCAic2Vjb25kUGFyZW50VmVydGV4UG9zaXRpb24iLCAidGhpcmRQYXJlbnRWZXJ0ZXhQb3NpdGlvbiIsICJSMXgiLCAiUjF5IiwgIlIyeCIsICJSMnkiLCAiUjN4IiwgIlIzeSIsICJQMXgiLCAiUDJ4IiwgIlAzeCIsICJQMXkiLCAiUDJ5IiwgIlAzeSIsICJQMXUiLCAiUDF2IiwgIlAydSIsICJQMnYiLCAiUDN1IiwgIlAzdiIsICJ0ZXh0dXJlQ29vcmRpbmF0ZXNNYXRyaXgiLCAiaW52ZXJ0MyIsICJmaXJzdFRyYW5zZm9ybWVkUGFyZW50VmVydGljZXNDb21wb25lbnQiLCAidHJhbnNmb3JtMyIsICJzZWNvbmRUcmFuc2Zvcm1lZFBhcmVudFZlcnRpY2VzQ29tcG9uZW50IiwgIk94IiwgIlV4IiwgIlZ4IiwgIk95IiwgIlV5IiwgIlZ5IiwgInRyYW5zZm9ybWVkUGFyZW50VmVydGljZXNNYXRyaXgiLCAiaW52ZXJ0MiIsICJmaXJzdEFkanVzdGVkVGV4dHVyZUNvb3JkaW5hdGUiLCAidHJhbnNmb3JtMiIsICJzZWNvbmRBZGp1c3RlZFRleHR1cmVDb29yZGluYXRlIiwgInRoaXJkQWRqdXN0ZWRUZXh0dXJlQ29vcmRpbmF0ZSIsICJhZGp1c3RlZFRleHR1cmVDb29yZGluYXRlVHVwbGUiLCAiVGV4dHVyZWRGYWNldCIsICJGYWNldCIsICJ2ZXJ0aWNlcyIsICJub3JtYWwiLCAiZWRnZXMiLCAiaW1hZ2VOYW1lIiwgInRleHR1cmVDb29yZGluYXRlVHVwbGVzIiwgImdldEltYWdlTmFtZSIsICJnZXRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyIsICJnZXRNYXBwZWRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyIsICJpbWFnZU1hcEpTT04iLCAianNvbiIsICJleHRlbnQiLCAibWFwcGVkVGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMiLCAiY2FsY3VsYXRlTWFwcGVkVGV4dHVyZUNvb3JkaW5hdGVUdXBsZXMiLCAicGVybXV0ZSIsICJwbGFjZXMiLCAiZnJvbVZlcnRpY2VzQW5kTWFyZ2luT2ZFcnJvciIsICJtYXJnaW5PZkVycm9yIiwgInRleHR1cmVkRmFjZXQiLCAiYXJlYSIsICJjYWxjdWxhdGVBcmVhIiwgImFyZWFBcHByb3hpbWF0ZWx5RXF1YWxUb1plcm8iLCAiaXNBcHByb3hpbWF0ZWx5RXF1YWxUb1plcm8iLCAiY2FsY3VsYXRlTm9ybWFsIiwgIk5vcm1hbCIsICJwYXJlbnRWZXJ0aWNlcyIsICJhZGp1c3RlZFRleHR1cmVDb29yZGluYXRlVHVwbGUiLCAiY2FsY3VsYXRlQWRqdXN0ZWRUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyIsICJjYWxjdWxhdGVFZGdlcyIsICJFZGdlIiwgImNsb25lIiwgImdldFZlcnRpY2VzIiwgImdldE5vcm1hbCIsICJnZXRFZGdlcyIsICJjbG9uZVZlcnRpY2VzIiwgImNsb25lTm9ybWFsIiwgImNsb25lRWRnZXMiLCAiY2xvbmVUZXh0dXJlQ29vcmRpbmF0ZVR1cGxlcyIsICJmcm9tVGV4dHVyZUNvb3JkaW5hdGVUdXBsZXNDb29yZGluYXRlc1R1cGxlc0luZGV4VHVwbGVJbWFnZU5hbWVBbmRNYXJnaW5PZkVycm9yIiwgImNvb3JkaW5hdGVUdXBsZXMiLCAiaW5kZXhUdXBsZSIsICJ2ZXJ0aWNlc0Zyb21Db29yZGluYXRlVHVwbGVzQW5kSW5kZXhUdXBsZSIsICJWZXJ0ZXgiLCAicmVxdWlyZV90ZXh0dXJlZCIsICJUZXh0dXJlZENhbnZhc0VsZW1lbnQiLCAiQ2FudmFzRWxlbWVudCIsICJtYXNrUmVmZXJlbmNlIiwgInRyYW5zZm9ybSIsICJmYWNldHMiLCAibWFza3MiLCAiY29vcmRpbmF0ZXMiLCAiaW5kZXhlcyIsICJpbWFnZU5hbWUiLCAidGV4dHVyZUNvb3JkaW5hdGVzIiwgImNyZWF0ZUZhY2V0cyIsICJtYXJnaW5PZkVycm9yIiwgImluZGV4VHVwbGVzIiwgInJlZHVjZSIsICJpbmRleFR1cGxlIiwgImluZGV4IiwgInZlcnRleFRleHR1cmVDb29yZGluYXRlVHVwbGVzIiwgImNvb3JkaW5hdGVUdXBsZXMiLCAidGV4dHVyZWRGYWNldCIsICJUZXh0dXJlZEZhY2V0IiwgImZyb21UZXh0dXJlQ29vcmRpbmF0ZVR1cGxlc0Nvb3JkaW5hdGVzVHVwbGVzSW5kZXhUdXBsZUltYWdlTmFtZUFuZE1hcmdpbk9mRXJyb3IiLCAiZmFjZXQiLCAicHVzaCIsICJzZXRGYWNldHMiLCAiYWRkRmFjZXRzIiwgImNvbG91clJlbmRlcmVyIiwgInRleHR1cmVSZW5kZXJlciIsICJnZXRGYWNldHMiLCAiZnJvbVByb3BlcnRpZXMiLCAiQ2xhc3MiLCAicHJvcGVydGllcyIsICJyZW1haW5pbmdBcmd1bWVudHMiLCAiQ2FtZXJhIiwgIkNhbnZhcyIsICJDYW52YXNFbGVtZW50IiwgIkNvbG91cmVkQ2FudmFzRWxlbWVudCIsICJEZXNpZ25DYW1lcmEiLCAiR2FtaW5nQ2FtZXJhIiwgIk1hc2siLCAiUGFydCIsICJSZWFjdCIsICJTY2VuZSIsICJUZXh0dXJlZENhbnZhc0VsZW1lbnQiLCAibWF0cml4TWF0aHMiLCAicHJlbG9hZFV0aWxpdGllcyIsICJ2ZWN0b3JNYXRocyIsICJDb2xvdXJlZFNxdWFyZSIsICJjb29yZGluYXRlcyIsICJpbmRleGVzIiwgImRlZmF1bHRDb2xvdXIiLCAiQ29sb3VyZWRDYW52YXNFbGVtZW50IiwgImZyb21Qcm9wZXJ0aWVzIiwgInByb3BlcnRpZXMiLCAiY29sb3VyIiwgImNvbG91cmVkU3F1YXJlIiwgIkZhY2UiLCAicHJvcGVydGllcyIsICJjb2xvdXIiLCAiQ29sb3VyZWRTcXVhcmUiLCAicG9zaXRpb24iLCAiZGVmYXVsdENvbG91ciIsICJDdWJlIiwgInByb3BlcnRpZXMiLCAiY29sb3VyIiwgIkZhY2UiLCAicm90YXRpb25zIiwgInJlcXVpcmVfY3ViZSIsICJjdWJlRXhhbXBsZSIsICJjYW52YXMiLCAiQ2FudmFzIiwgIlNjZW5lIiwgIlBhcnQiLCAiQ3ViZSIsICJjb2xvdXIiLCAiRGVzaWduQ2FtZXJhIiwgInBlcnNpc3QiLCAiVGV4dHVyZWRRdWFkcmFuZ2xlIiwgImNvb3JkaW5hdGVzIiwgImluZGV4ZXMiLCAiZGVmYXVsdEltYWdlTmFtZSIsICJkZWZhdWx0VGV4dHVyZUNvb3JkaW5hdGVzIiwgIlRleHR1cmVkQ2FudmFzRWxlbWVudCIsICJmcm9tUHJvcGVydGllcyIsICJwcm9wZXJ0aWVzIiwgImltYWdlTmFtZSIsICJ0ZXh0dXJlQ29vcmRpbmF0ZXMiLCAidGV4dHVyZWRRdWFkcmFuZ2xlIiwgInByZWxvYWRJbWFnZXMiLCAicHJlbG9hZFV0aWxpdGllcyIsICJob3N0IiwgImltYWdlTmFtZXMiLCAiaW1hZ2VEaXJlY3RvcnlVUkkiLCAiZ2xvYmFsVGhpcyIsICJ0aWxpbmdFeGFtcGxlIiwgImltYWdlcyIsICJjYW52YXMiLCAiQ2FudmFzIiwgIlNjZW5lIiwgIlBhcnQiLCAiaW1hZ2VUaWxpbmciLCAiTWFzayIsICJyZWZlcmVuY2UiLCAiQ29sb3VyZWRTcXVhcmUiLCAic2NhbGUiLCAicG9zaXRpb24iLCAiVGV4dHVyZWRRdWFkcmFuZ2xlIiwgImltYWdlTmFtZSIsICJtYXNrUmVmZXJlbmNlIiwgIkRlc2lnbkNhbWVyYSIsICJzaW1wbGVFeGFtcGxlIiwgImNhbnZhcyIsICJDYW52YXMiLCAiU2NlbmUiLCAiUGFydCIsICJDb2xvdXJlZFNxdWFyZSIsICJjb2xvdXIiLCAiRGVzaWduQ2FtZXJhIiwgInJlcXVpcmVfbWFza2luZyIsICJtYXNraW5nRXhhbXBsZSIsICJjYW52YXMiLCAiQ2FudmFzIiwgIlNjZW5lIiwgIlBhcnQiLCAiTWFzayIsICJyZWZlcmVuY2UiLCAiQ3ViZSIsICJzY2FsZSIsICJtYXNrUmVmZXJlbmNlIiwgIkRlc2lnbkNhbWVyYSIsICJUZXh0dXJlZFRyaWFuZ2xlIiwgImNvb3JkaW5hdGVzIiwgImluZGV4ZXMiLCAiZGVmYXVsdEltYWdlTmFtZSIsICJkZWZhdWx0VGV4dHVyZUNvb3JkaW5hdGVzIiwgIlRleHR1cmVkQ2FudmFzRWxlbWVudCIsICJmcm9tUHJvcGVydGllcyIsICJwcm9wZXJ0aWVzIiwgImltYWdlTmFtZSIsICJ0ZXh0dXJlQ29vcmRpbmF0ZXMiLCAidGV4dHVyZWRUcmlhbmdsZSIsICJTaWRlIiwgInByb3BlcnRpZXMiLCAiVGV4dHVyZWRUcmlhbmdsZSIsICJzY2FsZSIsICJNYXRoIiwgInNxcnQiLCAicG9zaXRpb24iLCAicm90YXRpb25zIiwgIlB5cmFtaWQiLCAicHJvcGVydGllcyIsICJTaWRlIiwgInJvdGF0aW9ucyIsICJyZXF1aXJlX3B5cmFtaWQiLCAicHJlbG9hZEltYWdlTWFwIiwgInByZWxvYWRVdGlsaXRpZXMiLCAiaG9zdCIsICJpbWFnZU1hcFVSSSIsICJpbWFnZU1hcEpTT04iLCAiZ2xvYmFsVGhpcyIsICJweXJhbWlkRXhhbXBsZSIsICJpbWFnZU1hcCIsICJjYW52YXMiLCAiQ2FudmFzIiwgIlNjZW5lIiwgIlBhcnQiLCAiUHlyYW1pZCIsICJHYW1pbmdDYW1lcmEiLCAiZXhhbXBsZSIsICJ3aW5kb3ciLCAibG9jYXRpb24iLCAic2VhcmNoIiwgInN1YnN0cmluZyIsICJjdWJlRXhhbXBsZSIsICJ0aWxpbmdFeGFtcGxlIiwgInNpbXBsZUV4YW1wbGUiLCAibWFza2luZ0V4YW1wbGUiLCAicHlyYW1pZEV4YW1wbGUiXQp9Cg==
