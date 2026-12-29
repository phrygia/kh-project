package com.kh.books.token;

import java.time.Duration;
import java.time.Instant;
import java.util.Base64;
import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import com.kh.books.auth.model.vo.CustomUserDetails;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component 
public class TokenUtil {
	@Value("${jwt.secret}")
	private String secretKey;  
	private SecretKey key;
	
	@PostConstruct
	public void init() {
		byte[] arr = Base64.getDecoder().decode(secretKey);
		this.key = Keys.hmacShaKeyFor(arr);
	}
	
	public String getAccessToken(CustomUserDetails user) {
		return createToken(user, Duration.ofDays(1));
	}
	
	public String getRefreshToken(CustomUserDetails user) {
		return createToken(user, Duration.ofDays(1));
	}
	
	private String createToken(CustomUserDetails user, Duration duration) {
		Instant now = Instant.now();
		return Jwts.builder()
				   .subject(user.getUsername())
				   .issuedAt(Date.from(now))
				   .expiration(Date.from(now.plus(duration)))
				   .claim("memberName", user.getUsername())
				   .signWith(key)
				   .compact();
	}
	
	public Claims parseJwt(String token) {
		return Jwts.parser()
				   .verifyWith(key) // 서명 확인
				   .build()
				   .parseSignedClaims(token)
				   .getPayload();
	}
}
