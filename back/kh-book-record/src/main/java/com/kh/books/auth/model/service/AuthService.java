package com.kh.books.auth.model.service;

import java.util.Map;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.kh.books.auth.model.dto.LoginRequestDto;
import com.kh.books.auth.model.dto.LoginResponseDto;
import com.kh.books.auth.model.vo.CustomUserDetails;
import com.kh.books.token.model.service.TokenService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

	private final AuthenticationManager authenticationManager; // 2,3번을 provider에게 전달함
	private final TokenService tokenService;
	
	public LoginResponseDto login(@Valid LoginRequestDto lrd) {
		// 실패하면 AuthenticationException 발생 => GlobalExceptionHandler에서 401로 응답
		Authentication auth = authenticationManager.authenticate(
				new UsernamePasswordAuthenticationToken(lrd.getMemberId(), lrd.getMemberPwd()) // 인증 신청서 (비밀번호 평문)
		);

		CustomUserDetails user = (CustomUserDetails)auth.getPrincipal();
		log.info("로그인에 성공한 회원의 아이디 : {}, 이름 : {}" , user.getUsername(), user.getMemberName());
		
		Map<String, String> tokens = tokenService.getTokens(user);
		
		return LoginResponseDto.builder()
							   .memberId(user.getUsername())
							   .memberName(user.getMemberName())
							   .role(user.getRole())
							   .accessToken(tokens.get("accessToken"))
							   .refreshToken(tokens.get("refreshToken"))
							   .build();
	}
}
