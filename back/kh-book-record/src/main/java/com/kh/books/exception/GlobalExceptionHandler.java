package com.kh.books.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.kh.books.exception.model.dto.ErrorResponse;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

	@ExceptionHandler(DuplicateIdException.class)
	public ResponseEntity<ErrorResponse> handleDuplicateId(DuplicateIdException e) {
		return ResponseEntity.badRequest().body(new ErrorResponse(400, e.getMessage(), null));
	}
	
	@ExceptionHandler(AuthenticationException.class)
	public ResponseEntity<ErrorResponse> handleAuthentication(AuthenticationException e) {
		return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
							 .body(new ErrorResponse(401, "아이디 또는 비밀번호가 일치하지 않습니다.", null));
	}
	
	@ExceptionHandler(KakaoApiException.class)
	public ResponseEntity<ErrorResponse> handleKakaoApi(KakaoApiException e) {
	    log.error("카카오 API 호출 실패", e);
	    // 외부 서버 문제
	    return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
	                         .body(new ErrorResponse(502, e.getMessage(), null));
	}
}
