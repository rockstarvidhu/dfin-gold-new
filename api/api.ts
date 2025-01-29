/* eslint-disable */
/* tslint:disable */
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export interface AddAlertDto {
  /**
   * company id
   * @example "dh878"
   */
  companyId: string;
  /**
   * device id
   * @example "dh878"
   */
  deviceId: string;
  /** @example false */
  isLessThanOrEqualTo: boolean;
  /**
   * metal rate type
   * @example "ouncePriceUSD"
   */
  rateType: string;
  /** @example 4 */
  targetPrice: number;
}

export interface Address {
  line1: string;
  line2: string;
  country: string;
  mapLink: string;
  pin: string;
  state: string;
}

export interface AddressDto {
  line1: string;
  line2?: string;
  country: string;
  mapLink: string;
  pin: string;
  state: string;
}

export type AlertControllerAddAlertsData = object;

export interface Alerts {
  company: User;
  deviceId: string;
  isLessThanOrEqualTo: boolean;
  rateType: string;
  status: object;
  targetPrice: number;
}

export type AuthControllerAfterLoginData = object;

export type AuthControllerLoginData = TokenResponse;

export type AuthControllerLogoutData = any;

export type AuthControllerLogoutMobileData = any;

export type AuthControllerMobileLoginData = User;

export type AuthControllerRefreshTokenData = TokenResponse;

export type AuthControllerSendPasswordResetEmailData = object;

export type AuthControllerUpdatePasswordData = User;

export interface BankAddress {
  IBAN: string;
  accountNo: string;
  bankName: string;
  branch: string;
  city: string;
  country: string;
}

export interface BankAddressDto {
  IBAN: string;
  accountNo: string;
  bankName: string;
  branch: string;
  city: string;
  country: string;
}

export interface Color {
  primary: string;
  secondary: string;
}

export interface ColorDto {
  primary: string;
  secondary: string;
}

export interface CreateNewsDto {
  /**
   * content
   * @example "News Content"
   */
  content: string;
  /**
   * title
   * @example "News Title"
   */
  title: string;
}

export interface CreateNotificationDto {
  /**
   * Notification content
   * @example "Notification Title Content"
   */
  content: string;
}

export interface CreateUserDto {
  /**
   * About Us
   * @example "About Us"
   */
  aboutUs: string;
  /**
   * Address Information
   * @example {"line1":"123 Main St","line2":"Apt 4B","state":"California","mapLink":"California","country":"USA","pin":"12345"}
   */
  address?: AddressDto;
  /**
   * Bank Address Information
   * @example {"bankName":"My Bank","accountNo":"1234567890","IBAN":"ABCD1234","branch":"Main Branch","city":"New York","country":"USA"}
   */
  bankAddress?: BankAddressDto;
  /**
   * Color Configuration
   * @example {"primary":"#hfdsh","secondary":"fddfhhf"}
   */
  color: ColorDto;
  /**
   * User Email
   * @example "JohnDoe@gmail.com"
   */
  email: string;
  /**
   * Logo
   * @format binary
   */
  logo: File;
  /**
   * User Name
   * @example "John Doe"
   */
  name: string;
  /**
   * Contact Number
   * @example "908967878"
   */
  phone: number;
  /** @example false */
  showAddress: boolean;
  /** @example false */
  showBankAddress: boolean;
  /** @example false */
  showEmail: boolean;
  /** @example false */
  showPhone: boolean;
  /** @example false */
  showWhatsapp: boolean;
  /**
   *  Whatsapp Number
   * @example "908967878"
   */
  whatsapp: number;
}

export interface LoginDto {
  /** @example "admin@mail.com" */
  email: string;
  /** @example "admin" */
  password: string;
}

export interface LogoutDto {
  /** @example "Fhdh78ds" */
  deviceId: string;
}

export interface MobileLoginDto {
  /** @example "Fhdh78ds" */
  companyCode?: string;
  /** @example "Fhdh78ds" */
  deviceId: string;
}

export interface News {
  _id: string;
  content: string;
  /** @format date-time */
  createdAt: string;
  status: NewsStatusEnum;
  title: string;
}

export type NewsControllerDeleteData = boolean;

export type NewsControllerGetAllCompanyNewsData = NewsResponse;

export interface NewsControllerGetAllCompanyNewsParams {
  page: number;
  perPage: number;
  userId: string;
}

export type NewsControllerGetAllData = NewsResponse;

export interface NewsControllerGetAllParams {
  page: number;
  perPage: number;
}

export type NewsControllerGetData = object;

export type NewsControllerPatchData = object;

export type NewsControllerPostData = object;

export interface NewsResponse {
  news: News[];
  pagination: PageData;
}

export type NewsStatusEnum = "ACTIVE" | "INACTIVE" | "SUSPENDED";

export interface Notification {
  content: string;
  /** @format date-time */
  createdAt: string;
  status: NotificationStatusEnum;
}

export type NotificationControllerGetAllCompanyNotificationsData = NotificationResponse;

export interface NotificationControllerGetAllCompanyNotificationsParams {
  page: number;
  perPage: number;
  userId: string;
}

export type NotificationControllerGetAllData = NotificationResponse;

export interface NotificationControllerGetAllParams {
  page: number;
  perPage: number;
}

export type NotificationControllerPostData = object;

export interface NotificationResponse {
  notifications: Notification[];
  pagination: PageData;
}

export type NotificationStatusEnum = "ACTIVE" | "INACTIVE" | "SUSPENDED";

export interface PageData {
  page: number;
  pageCount: number;
  total: number;
}

export interface RateAdjustments {
  kilo995Ask: number;
  kilo995Bid: number;
  kilo999Ask: number;
  kilo999Bid: number;
  gramAsk: number;
  gramBid: number;
  ounceAsk: number;
  ounceBid: number;
  ttbAsk: number;
  ttbBid: number;
}

export type RatesControllerGetLiveRatesData = any;

export interface RatesControllerGetLiveRatesParams {
  userId: string;
}

export type RatesControllerGetPercentData = RateAdjustments;

export type RatesControllerGetTablenamesData = any;

export interface RatesControllerGetTablenamesParams {
  userId: string;
}

export type RatesControllerUpdatePercentData = RateAdjustments;

export interface RefreshDto {
  refreshToken: string;
}

export interface ResetMailDto {
  /** @example "admin@buk.com" */
  email: string;
}

export type SeedControllerSeedSuperAdminData = User;

export interface StatusResponse {
  status: string;
}

export interface TokenResponse {
  accessToken: string;
  refreshToken: string;
}

export interface UpdateAdminDto {
  /**
   * User Email
   * @example "JohnDoe@gmail.com"
   */
  email?: string;
  /**
   * Logo
   * @format binary
   */
  logo?: File;
  /**
   * User Name
   * @example "John Doe"
   */
  name?: string;
}

export interface UpdateNewsDto {
  /**
   * content
   * @example "News Content"
   */
  content: string;
  /**
   * id of the news
   * @example "dh878"
   */
  id: string;
  /**
   * title
   * @example "News Title"
   */
  title: string;
}

export interface UpdatePasswordDto {
  /** @example "dskdls" */
  password: string;
  /** @example "dskdls" */
  token: string;
}

export interface UpdateSpreadsDto {
  /** @example -235 */
  kilo995Ask: number;
  /** @example 0 */
  kilo995Bid: number;
  /** @example -200 */
  kilo999Ask: number;
  /** @example 120 */
  kilo999Bid: number;
  /** @example -40 */
  gramAsk: number;
  /** @example -120 */
  gramBid: number;
  /** @example 0.5 */
  ounceAsk: number;
  /** @example -0.5 */
  ounceBid: number;
  /** @example 2 */
  ttbAsk: number;
  /** @example -2 */
  ttbBid: number;
}

export interface UpdateUserDto {
  /**
   * About Us
   * @example "About Us"
   */
  aboutUs: string;
  /**
   * Address Information
   * @example {"line1":"123 Main St","line2":"Apt 4B","state":"California","country":"USA","pin":"12345"}
   */
  address?: AddressDto;
  /**
   * Bank Address Information
   * @example {"bankName":"My Bank","accountNo":"1234567890","IBAN":"ABCD1234","branch":"Main Branch","city":"New York","country":"USA"}
   */
  bankAddress?: BankAddressDto;
  /** Color Configuration */
  color?: ColorDto;
  /**
   * User Email
   * @example "JohnDoe@gmail.com"
   */
  email?: string;
  /**
   * Logo
   * @format binary
   */
  logo?: File;
  /**
   * User Name
   * @example "John Doe"
   */
  name?: string;
  /**
   * Contact Number
   * @example "908967878"
   */
  phone?: number;
  /** @example false */
  showAddress?: boolean;
  /** @example false */
  showBankAddress?: boolean;
  /** @example false */
  showEmail?: boolean;
  /** @example false */
  showPhone?: boolean;
  /** @example false */
  showWhatsapp?: boolean;
  /**
   *  Whatsapp Number
   * @example "908967878"
   */
  whatsapp?: number;
}

export interface UpdateVisibilityDto {
  /** @example false */
  showAddress: boolean;
  /** @example false */
  showBankAddress: boolean;
  /** @example false */
  showEmail: boolean;
  /** @example false */
  showPhone: boolean;
  /** @example false */
  showWhatsapp: boolean;
}

export interface User {
  aboutUs: string;
  address: Address;
  bankAddress: BankAddress;
  color: Color;
  companyCode: string;
  email: string;
  logo: string;
  name: string;
  passwordHash: string;
  phone: number;
  role: object;
  showAddress: boolean;
  showBankAddress: boolean;
  showEmail: boolean;
  showPhone: boolean;
  showWhatsapp: boolean;
  status: object;
  whatsapp: number;
}

export type UserControllerActivateProfileData = object;

export type UserControllerAfterLoginData = object;

export type UserControllerCreateData = User;

export type UserControllerDeleteData = object;

export type UserControllerGetData = UsersResponse;

export type UserControllerGetInfoData = User;

export interface UserControllerGetParams {
  page: number;
  perPage: number;
}

export type UserControllerGetUserDetailData = object;

export type UserControllerPauseProfileData = object;

export type UserControllerUpdateData = object;

export type UserControllerUpdateSelfData = object;

export type UserControllerUpdateVisibilityData = object;

export interface UserResponse {
  address: any;
  bankAddress: any;
  color: any;
  email: string;
  logo: string;
  name: string;
  phone: number;
  role: string;
  showAddress: boolean;
  showBankAddress: boolean;
  showEmail: boolean;
  showPhone: boolean;
  showWhatsapp: boolean;
  status: string;
  whatsapp: number;
}

export interface UsersResponse {
  pagination: PageData;
  users: UserResponse[];
}

export type QueryParamsType = Record<string | number, any>;
export type ResponseFormat = keyof Omit<Body, "body" | "bodyUsed">;

export interface FullRequestParams extends Omit<RequestInit, "body"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseFormat;
  /** request body */
  body?: unknown;
  /** base url */
  baseUrl?: string;
  /** request cancellation token */
  cancelToken?: CancelToken;
}

export type RequestParams = Omit<FullRequestParams, "body" | "method" | "query" | "path">;

export interface ApiConfig<SecurityDataType = unknown> {
  baseUrl?: string;
  baseApiParams?: Omit<RequestParams, "baseUrl" | "cancelToken" | "signal">;
  securityWorker?: (securityData: SecurityDataType | null) => Promise<RequestParams | void> | RequestParams | void;
  customFetch?: typeof fetch;
}

export interface HttpResponse<D extends unknown, E extends unknown = unknown> extends Response {
  data: D;
  error: E;
}

type CancelToken = Symbol | string | number;

export enum ContentType {
  Json = "application/json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public baseUrl: string = "";
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private abortControllers = new Map<CancelToken, AbortController>();
  private customFetch = (...fetchParams: Parameters<typeof fetch>) => fetch(...fetchParams);

  private baseApiParams: RequestParams = {
    credentials: "same-origin",
    headers: {},
    redirect: "follow",
    referrerPolicy: "no-referrer",
  };

  constructor(apiConfig: ApiConfig<SecurityDataType> = {}) {
    Object.assign(this, apiConfig);
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected encodeQueryParam(key: string, value: any) {
    const encodedKey = encodeURIComponent(key);
    return `${encodedKey}=${encodeURIComponent(typeof value === "number" ? value : `${value}`)}`;
  }

  protected addQueryParam(query: QueryParamsType, key: string) {
    return this.encodeQueryParam(key, query[key]);
  }

  protected addArrayQueryParam(query: QueryParamsType, key: string) {
    const value = query[key];
    return value.map((v: any) => this.encodeQueryParam(key, v)).join("&");
  }

  protected toQueryString(rawQuery?: QueryParamsType): string {
    const query = rawQuery || {};
    const keys = Object.keys(query).filter((key) => "undefined" !== typeof query[key]);
    return keys
      .map((key) => (Array.isArray(query[key]) ? this.addArrayQueryParam(query, key) : this.addQueryParam(query, key)))
      .join("&");
  }

  protected addQueryParams(rawQuery?: QueryParamsType): string {
    const queryString = this.toQueryString(rawQuery);
    return queryString ? `?${queryString}` : "";
  }

  private contentFormatters: Record<ContentType, (input: any) => any> = {
    [ContentType.Json]: (input: any) =>
      input !== null && (typeof input === "object" || typeof input === "string") ? JSON.stringify(input) : input,
    [ContentType.Text]: (input: any) => (input !== null && typeof input !== "string" ? JSON.stringify(input) : input),
    [ContentType.FormData]: (input: any) =>
      Object.keys(input || {}).reduce((formData, key) => {
        const property = input[key];
        formData.append(
          key,
          property instanceof Blob
            ? property
            : typeof property === "object" && property !== null
            ? JSON.stringify(property)
            : `${property}`,
        );
        return formData;
      }, new FormData()),
    [ContentType.UrlEncoded]: (input: any) => this.toQueryString(input),
  };

  protected mergeRequestParams(params1: RequestParams, params2?: RequestParams): RequestParams {
    return {
      ...this.baseApiParams,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...(this.baseApiParams.headers || {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected createAbortSignal = (cancelToken: CancelToken): AbortSignal | undefined => {
    if (this.abortControllers.has(cancelToken)) {
      const abortController = this.abortControllers.get(cancelToken);
      if (abortController) {
        return abortController.signal;
      }
      return void 0;
    }

    const abortController = new AbortController();
    this.abortControllers.set(cancelToken, abortController);
    return abortController.signal;
  };

  public abortRequest = (cancelToken: CancelToken) => {
    const abortController = this.abortControllers.get(cancelToken);

    if (abortController) {
      abortController.abort();
      this.abortControllers.delete(cancelToken);
    }
  };

  public request = async <T = any, E = any>({
    body,
    secure,
    path,
    type,
    query,
    format,
    baseUrl,
    cancelToken,
    ...params
  }: FullRequestParams): Promise<T> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.baseApiParams.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const queryString = query && this.toQueryString(query);
    const payloadFormatter = this.contentFormatters[type || ContentType.Json];
    const responseFormat = format || requestParams.format;

    return this.customFetch(`${baseUrl || this.baseUrl || ""}${path}${queryString ? `?${queryString}` : ""}`, {
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type && type !== ContentType.FormData ? { "Content-Type": type } : {}),
      },
      signal: (cancelToken ? this.createAbortSignal(cancelToken) : requestParams.signal) || null,
      body: typeof body === "undefined" || body === null ? null : payloadFormatter(body),
    }).then(async (response) => {
      const r = response as HttpResponse<T, E>;
      r.data = null as unknown as T;
      r.error = null as unknown as E;

      const data = !responseFormat
        ? r
        : await response[responseFormat]()
            .then((data) => {
              if (r.ok) {
                r.data = data;
              } else {
                r.error = data;
              }
              return r;
            })
            .catch((e) => {
              r.error = e;
              return r;
            });

      if (cancelToken) {
        this.abortControllers.delete(cancelToken);
      }

      if (!response.ok) throw data;
      return data.data;
    });
  };
}

/**
 * @title Novis api
 * @version 1.0
 * @contact
 *
 * main api
 */
export class Api<SecurityDataType extends unknown> extends HttpClient<SecurityDataType> {
  auth = {
    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerLogin
     * @request POST:/auth/login
     * @response `201` `AuthControllerLoginData`
     * @response `default` `TokenResponse`
     */
    authControllerLogin: (data: LoginDto, params: RequestParams = {}) =>
      this.request<AuthControllerLoginData, TokenResponse>({
        path: `/auth/login`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerRefreshToken
     * @request POST:/auth/refresh-token
     * @response `201` `AuthControllerRefreshTokenData`
     * @response `default` `TokenResponse`
     */
    authControllerRefreshToken: (data: RefreshDto, params: RequestParams = {}) =>
      this.request<AuthControllerRefreshTokenData, TokenResponse>({
        path: `/auth/refresh-token`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerLogout
     * @request DELETE:/auth/logout
     * @secure
     * @response `200` `AuthControllerLogoutData`
     * @response `401` `void` Unauthorized
     */
    authControllerLogout: (params: RequestParams = {}) =>
      this.request<AuthControllerLogoutData, void>({
        path: `/auth/logout`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerLogoutMobile
     * @request DELETE:/auth/logout-mobile
     * @response `200` `AuthControllerLogoutMobileData`
     */
    authControllerLogoutMobile: (data: LogoutDto, params: RequestParams = {}) =>
      this.request<AuthControllerLogoutMobileData, any>({
        path: `/auth/logout-mobile`,
        method: "DELETE",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerAfterLogin
     * @request GET:/auth/after-login
     * @secure
     * @response `200` `AuthControllerAfterLoginData`
     * @response `401` `void` Unauthorized
     */
    authControllerAfterLogin: (params: RequestParams = {}) =>
      this.request<AuthControllerAfterLoginData, void>({
        path: `/auth/after-login`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerMobileLogin
     * @request POST:/auth/mobile-login
     * @response `201` `AuthControllerMobileLoginData`
     * @response `default` `User`
     */
    authControllerMobileLogin: (data: MobileLoginDto, params: RequestParams = {}) =>
      this.request<AuthControllerMobileLoginData, User>({
        path: `/auth/mobile-login`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerSendPasswordResetEmail
     * @request POST:/auth/password-reset
     * @response `201` `AuthControllerSendPasswordResetEmailData`
     * @response `default` `StatusResponse`
     */
    authControllerSendPasswordResetEmail: (data: ResetMailDto, params: RequestParams = {}) =>
      this.request<AuthControllerSendPasswordResetEmailData, StatusResponse>({
        path: `/auth/password-reset`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Auth
     * @name AuthControllerUpdatePassword
     * @request POST:/auth/update-password
     * @response `201` `AuthControllerUpdatePasswordData`
     * @response `default` `User`
     */
    authControllerUpdatePassword: (data: UpdatePasswordDto, params: RequestParams = {}) =>
      this.request<AuthControllerUpdatePasswordData, User>({
        path: `/auth/update-password`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),
  };
  users = {
    /**
     * No description
     *
     * @tags Users
     * @name UserControllerCreate
     * @request POST:/users
     * @secure
     * @response `201` `UserControllerCreateData`
     * @response `401` `void` Unauthorized
     * @response `default` `UserResponse`
     */
    userControllerCreate: (data: CreateUserDto, params: RequestParams = {}) =>
      this.request<UserControllerCreateData, void | UserResponse>({
        path: `/users`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerGet
     * @request GET:/users
     * @secure
     * @response `200` `UserControllerGetData`
     * @response `401` `void` Unauthorized
     * @response `default` `UsersResponse`
     */
    userControllerGet: (query: UserControllerGetParams, params: RequestParams = {}) =>
      this.request<UserControllerGetData, void | UsersResponse>({
        path: `/users`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerGetInfo
     * @request GET:/users/user-info
     * @secure
     * @response `200` `UserControllerGetInfoData`
     * @response `401` `void` Unauthorized
     * @response `default` `UserResponse`
     */
    userControllerGetInfo: (params: RequestParams = {}) =>
      this.request<UserControllerGetInfoData, void | UserResponse>({
        path: `/users/user-info`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerGetUserDetail
     * @request GET:/users/{id}
     * @secure
     * @response `200` `UserControllerGetUserDetailData`
     * @response `401` `void` Unauthorized
     * @response `default` `UserResponse`
     */
    userControllerGetUserDetail: (id: string, params: RequestParams = {}) =>
      this.request<UserControllerGetUserDetailData, void | UserResponse>({
        path: `/users/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerDelete
     * @request DELETE:/users/{id}
     * @secure
     * @response `200` `UserControllerDeleteData`
     * @response `401` `void` Unauthorized
     * @response `default` `UserResponse`
     */
    userControllerDelete: (id: string, params: RequestParams = {}) =>
      this.request<UserControllerDeleteData, void | UserResponse>({
        path: `/users/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerUpdate
     * @request PATCH:/users/{id}
     * @secure
     * @response `200` `UserControllerUpdateData`
     * @response `401` `void` Unauthorized
     * @response `default` `UserResponse`
     */
    userControllerUpdate: (id: string, data: UpdateUserDto, params: RequestParams = {}) =>
      this.request<UserControllerUpdateData, void | UserResponse>({
        path: `/users/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerUpdateSelf
     * @request PATCH:/users/update-self
     * @secure
     * @response `200` `UserControllerUpdateSelfData`
     * @response `401` `void` Unauthorized
     * @response `default` `UserResponse`
     */
    userControllerUpdateSelf: (data: UpdateAdminDto, params: RequestParams = {}) =>
      this.request<UserControllerUpdateSelfData, void | UserResponse>({
        path: `/users/update-self`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerUpdateVisibility
     * @request POST:/users/update-visibility
     * @secure
     * @response `201` `UserControllerUpdateVisibilityData`
     * @response `401` `void` Unauthorized
     * @response `default` `UserResponse`
     */
    userControllerUpdateVisibility: (data: UpdateVisibilityDto, params: RequestParams = {}) =>
      this.request<UserControllerUpdateVisibilityData, void | UserResponse>({
        path: `/users/update-visibility`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerPauseProfile
     * @request POST:/users/pause-profile/{id}
     * @secure
     * @response `201` `UserControllerPauseProfileData`
     * @response `401` `void` Unauthorized
     * @response `default` `UserResponse`
     */
    userControllerPauseProfile: (id: string, params: RequestParams = {}) =>
      this.request<UserControllerPauseProfileData, void | UserResponse>({
        path: `/users/pause-profile/${id}`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerActivateProfile
     * @request POST:/users/activate-profile/{id}
     * @secure
     * @response `201` `UserControllerActivateProfileData`
     * @response `401` `void` Unauthorized
     * @response `default` `UserResponse`
     */
    userControllerActivateProfile: (id: string, params: RequestParams = {}) =>
      this.request<UserControllerActivateProfileData, void | UserResponse>({
        path: `/users/activate-profile/${id}`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users
     * @name UserControllerAfterLogin
     * @request POST:/users/after-login
     * @secure
     * @response `201` `UserControllerAfterLoginData`
     * @response `401` `void` Unauthorized
     */
    userControllerAfterLogin: (params: RequestParams = {}) =>
      this.request<UserControllerAfterLoginData, void>({
        path: `/users/after-login`,
        method: "POST",
        secure: true,
        ...params,
      }),
  };
  rates = {
    /**
     * @description GET request to read data from table.
     *
     * @tags Metal Rates
     * @name RatesControllerGetTablenames
     * @request GET:/rates
     * @response `200` `RatesControllerGetTablenamesData`
     */
    ratesControllerGetTablenames: (query: RatesControllerGetTablenamesParams, params: RequestParams = {}) =>
      this.request<RatesControllerGetTablenamesData, any>({
        path: `/rates`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description SSE (Server-Sent Events) endpoint to get live rates.
     *
     * @tags Metal Rates
     * @name RatesControllerGetLiveRates
     * @request GET:/rates/live-rate
     * @response `200` `RatesControllerGetLiveRatesData`
     */
    ratesControllerGetLiveRates: (query: RatesControllerGetLiveRatesParams, params: RequestParams = {}) =>
      this.request<RatesControllerGetLiveRatesData, any>({
        path: `/rates/live-rate`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Metal Rates
     * @name RatesControllerUpdatePercent
     * @request POST:/rates/rate-adjustments
     * @secure
     * @response `201` `RatesControllerUpdatePercentData`
     * @response `401` `void` Unauthorized
     */
    ratesControllerUpdatePercent: (data: UpdateSpreadsDto, params: RequestParams = {}) =>
      this.request<RatesControllerUpdatePercentData, void>({
        path: `/rates/rate-adjustments`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Metal Rates
     * @name RatesControllerGetPercent
     * @request GET:/rates/rate-adjustments
     * @secure
     * @response `200` `RatesControllerGetPercentData`
     * @response `401` `void` Unauthorized
     * @response `default` `RateAdjustments`
     */
    ratesControllerGetPercent: (params: RequestParams = {}) =>
      this.request<RatesControllerGetPercentData, void | RateAdjustments>({
        path: `/rates/rate-adjustments`,
        method: "GET",
        secure: true,
        ...params,
      }),
  };
  notification = {
    /**
     * No description
     *
     * @tags Notifications
     * @name NotificationControllerGetAll
     * @request GET:/notification
     * @secure
     * @response `200` `NotificationControllerGetAllData`
     * @response `401` `void` Unauthorized
     * @response `default` `NotificationResponse`
     */
    notificationControllerGetAll: (query: NotificationControllerGetAllParams, params: RequestParams = {}) =>
      this.request<NotificationControllerGetAllData, void | NotificationResponse>({
        path: `/notification`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Notifications
     * @name NotificationControllerPost
     * @request POST:/notification
     * @secure
     * @response `201` `NotificationControllerPostData`
     * @response `401` `void` Unauthorized
     * @response `default` `Notification`
     */
    notificationControllerPost: (data: CreateNotificationDto, params: RequestParams = {}) =>
      this.request<NotificationControllerPostData, void | Notification>({
        path: `/notification`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Notifications
     * @name NotificationControllerGetAllCompanyNotifications
     * @request GET:/notification/company-notifications
     * @response `200` `NotificationControllerGetAllCompanyNotificationsData`
     * @response `default` `NotificationResponse`
     */
    notificationControllerGetAllCompanyNotifications: (
      query: NotificationControllerGetAllCompanyNotificationsParams,
      params: RequestParams = {},
    ) =>
      this.request<NotificationControllerGetAllCompanyNotificationsData, NotificationResponse>({
        path: `/notification/company-notifications`,
        method: "GET",
        query: query,
        ...params,
      }),
  };
  news = {
    /**
     * No description
     *
     * @tags News
     * @name NewsControllerGetAll
     * @request GET:/news
     * @secure
     * @response `200` `NewsControllerGetAllData`
     * @response `401` `void` Unauthorized
     * @response `default` `NewsResponse`
     */
    newsControllerGetAll: (query: NewsControllerGetAllParams, params: RequestParams = {}) =>
      this.request<NewsControllerGetAllData, void | NewsResponse>({
        path: `/news`,
        method: "GET",
        query: query,
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags News
     * @name NewsControllerPost
     * @request POST:/news
     * @secure
     * @response `201` `NewsControllerPostData`
     * @response `401` `void` Unauthorized
     * @response `default` `News`
     */
    newsControllerPost: (data: CreateNewsDto, params: RequestParams = {}) =>
      this.request<NewsControllerPostData, void | News>({
        path: `/news`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags News
     * @name NewsControllerPatch
     * @request PATCH:/news
     * @secure
     * @response `200` `NewsControllerPatchData`
     * @response `401` `void` Unauthorized
     * @response `default` `News`
     */
    newsControllerPatch: (data: UpdateNewsDto, params: RequestParams = {}) =>
      this.request<NewsControllerPatchData, void | News>({
        path: `/news`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags News
     * @name NewsControllerGetAllCompanyNews
     * @request GET:/news/company-news
     * @response `200` `NewsControllerGetAllCompanyNewsData`
     * @response `default` `NewsResponse`
     */
    newsControllerGetAllCompanyNews: (query: NewsControllerGetAllCompanyNewsParams, params: RequestParams = {}) =>
      this.request<NewsControllerGetAllCompanyNewsData, NewsResponse>({
        path: `/news/company-news`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * No description
     *
     * @tags News
     * @name NewsControllerGet
     * @request GET:/news/{id}
     * @secure
     * @response `200` `NewsControllerGetData`
     * @response `401` `void` Unauthorized
     * @response `default` `News`
     */
    newsControllerGet: (id: string, params: RequestParams = {}) =>
      this.request<NewsControllerGetData, void | News>({
        path: `/news/${id}`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags News
     * @name NewsControllerDelete
     * @request DELETE:/news/{id}
     * @secure
     * @response `200` `NewsControllerDeleteData`
     * @response `401` `void` Unauthorized
     * @response `default` `News`
     */
    newsControllerDelete: (id: string, params: RequestParams = {}) =>
      this.request<NewsControllerDeleteData, void | News>({
        path: `/news/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
  alerts = {
    /**
     * No description
     *
     * @tags Rate Alerts
     * @name AlertControllerAddAlerts
     * @request POST:/alerts
     * @response `201` `AlertControllerAddAlertsData`
     * @response `default` `Alerts`
     */
    alertControllerAddAlerts: (data: AddAlertDto, params: RequestParams = {}) =>
      this.request<AlertControllerAddAlertsData, Alerts>({
        path: `/alerts`,
        method: "POST",
        body: data,
        type: ContentType.Json,
        ...params,
      }),
  };
  seed = {
    /**
     * No description
     *
     * @tags Seed Apis
     * @name SeedControllerSeedSuperAdmin
     * @request POST:/seed/super-admin
     * @response `201` `SeedControllerSeedSuperAdminData`
     */
    seedControllerSeedSuperAdmin: (params: RequestParams = {}) =>
      this.request<SeedControllerSeedSuperAdminData, any>({
        path: `/seed/super-admin`,
        method: "POST",
        ...params,
      }),
  };
}
