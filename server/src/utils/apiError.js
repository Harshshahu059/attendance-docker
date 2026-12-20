class ApiError extends Error {
    constructor(
        statusCode,
        message="Something went wrong",
        error=[],
        stack=""
    ){
        super(message);
        this.statusCode=statusCode;
        this.data=null;
        this.success=false;
        this.error=error;
    }
}

// class apiError {
//     constructor(
//         statuscode,
//         message="success"
//     ){
//         this.statuscode=statuscode,
//         this.message=message,
//         this.success=false
//     }
// }

export {ApiError}