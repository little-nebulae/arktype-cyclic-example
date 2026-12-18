export declare const AnyBaseErrorCodeSchema: import("arktype").Type<string>;
export declare const AnyBaseErrorMetaSchema: import("arktype").Type<import("./~arktype.js").AnyBaseErrorMetaSchema>;
export type AnyBaseErrorMeta = typeof AnyBaseErrorMetaSchema.infer;
export declare const BaseErrorCoreSchema: import("arktype").Generic<[["tCode", string], ["tMeta", {
    [x: string]: unknown;
} | null]], {
    readonly code: "tCode";
    readonly message: "string";
    readonly meta: "tMeta";
}, {}, {}>;
export declare const AnyBaseErrorCoreSchema: import("arktype").Type<import("./~arktype.js").AnyBaseErrorCoreSchema>;
export type AnyBaseErrorCore = typeof AnyBaseErrorCoreSchema.infer;
export declare const ResultScope: import("arktype").Scope<{
    AnyBaseErrorCore: import("./~arktype.js").AnyBaseErrorCoreSchema;
    Failure: import("arktype").GenericAst<[["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], {
        readonly success: "false";
        readonly error: "TError";
    }, {
        AnyBaseErrorCore: import("arktype").Type<import("./~arktype.js").AnyBaseErrorCoreSchema> & {
            readonly " brand": [import("arktype").Type<import("./~arktype.js").AnyBaseErrorCoreSchema>, "unparsed"];
        };
    } & {
        Failure: import("arktype").GenericAst<[["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], {
            readonly success: "false";
            readonly error: "TError";
        }, "$", "$">;
        Result: import("arktype").GenericAst<[["TData", unknown], ["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], "Success<TData> | Failure<TError>", "$", "$">;
        Success: import("arktype").GenericAst<[["TData", unknown]], {
            readonly success: "true";
            readonly data: "TData";
        }, "$", "$">;
    }, {
        AnyBaseErrorCore: import("arktype").Type<import("./~arktype.js").AnyBaseErrorCoreSchema> & {
            readonly " brand": [import("arktype").Type<import("./~arktype.js").AnyBaseErrorCoreSchema>, "unparsed"];
        };
    } & {
        Failure: import("arktype").GenericAst<[["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], {
            readonly success: "false";
            readonly error: "TError";
        }, "$", "$">;
        Result: import("arktype").GenericAst<[["TData", unknown], ["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], "Success<TData> | Failure<TError>", "$", "$">;
        Success: import("arktype").GenericAst<[["TData", unknown]], {
            readonly success: "true";
            readonly data: "TData";
        }, "$", "$">;
    }>;
    Result: import("arktype").GenericAst<[["TData", unknown], ["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], "Success<TData> | Failure<TError>", {
        AnyBaseErrorCore: import("arktype").Type<import("./~arktype.js").AnyBaseErrorCoreSchema> & {
            readonly " brand": [import("arktype").Type<import("./~arktype.js").AnyBaseErrorCoreSchema>, "unparsed"];
        };
    } & {
        Failure: import("arktype").GenericAst<[["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], {
            readonly success: "false";
            readonly error: "TError";
        }, "$", "$">;
        Result: import("arktype").GenericAst<[["TData", unknown], ["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], "Success<TData> | Failure<TError>", "$", "$">;
        Success: import("arktype").GenericAst<[["TData", unknown]], {
            readonly success: "true";
            readonly data: "TData";
        }, "$", "$">;
    }, {
        AnyBaseErrorCore: import("arktype").Type<import("./~arktype.js").AnyBaseErrorCoreSchema> & {
            readonly " brand": [import("arktype").Type<import("./~arktype.js").AnyBaseErrorCoreSchema>, "unparsed"];
        };
    } & {
        Failure: import("arktype").GenericAst<[["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], {
            readonly success: "false";
            readonly error: "TError";
        }, "$", "$">;
        Result: import("arktype").GenericAst<[["TData", unknown], ["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], "Success<TData> | Failure<TError>", "$", "$">;
        Success: import("arktype").GenericAst<[["TData", unknown]], {
            readonly success: "true";
            readonly data: "TData";
        }, "$", "$">;
    }>;
    Success: import("arktype").GenericAst<[["TData", unknown]], {
        readonly success: "true";
        readonly data: "TData";
    }, {
        AnyBaseErrorCore: import("arktype").Type<import("./~arktype.js").AnyBaseErrorCoreSchema> & {
            readonly " brand": [import("arktype").Type<import("./~arktype.js").AnyBaseErrorCoreSchema>, "unparsed"];
        };
    } & {
        Failure: import("arktype").GenericAst<[["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], {
            readonly success: "false";
            readonly error: "TError";
        }, "$", "$">;
        Result: import("arktype").GenericAst<[["TData", unknown], ["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], "Success<TData> | Failure<TError>", "$", "$">;
        Success: import("arktype").GenericAst<[["TData", unknown]], {
            readonly success: "true";
            readonly data: "TData";
        }, "$", "$">;
    }, {
        AnyBaseErrorCore: import("arktype").Type<import("./~arktype.js").AnyBaseErrorCoreSchema> & {
            readonly " brand": [import("arktype").Type<import("./~arktype.js").AnyBaseErrorCoreSchema>, "unparsed"];
        };
    } & {
        Failure: import("arktype").GenericAst<[["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], {
            readonly success: "false";
            readonly error: "TError";
        }, "$", "$">;
        Result: import("arktype").GenericAst<[["TData", unknown], ["TError", import("./~arktype.js").AnyBaseErrorCoreSchema]], "Success<TData> | Failure<TError>", "$", "$">;
        Success: import("arktype").GenericAst<[["TData", unknown]], {
            readonly success: "true";
            readonly data: "TData";
        }, "$", "$">;
    }>;
}>;
