package com.kh.books.auth.model.vo;

import java.sql.Date;
import java.util.Collection;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import lombok.Builder;
import lombok.Value;

@Value
@Builder
public class CustomUserDetails implements UserDetails {
	private String username; // memberId
	private String password; // memberPwd
	private String memberName;
	private Collection<? extends GrantedAuthority> authorities; // 이 회원이 가진 권한 목록 - 컬렉션 => List, Set
	private Date createDate;
	private String role; // * 필수 
	private String status;
}
