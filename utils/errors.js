export class AppError extends Error{
    constructor(message,statusCode){
        super(message);
        this.statusCode = statusCode;
        this.success = false;
    }
}

export class ConflictError extends AppError{
    constructor(message = "Conflict Error"){
        super(message, 409);
    }
}

export class NotFoundError extends AppError{
    constructor(message = "Resource Not Found"){
        super(message, 404);
    }
}

export class InternalServerError extends AppError{
    constructor(message = "Something went wrong"){
        super(message, 500);
    }
}

export class Unauthorized extends AppError{
    constructor(message = "Unauthorized"){
        super(message, 401);
    }
}