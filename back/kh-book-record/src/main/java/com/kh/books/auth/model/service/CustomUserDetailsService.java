package com.kh.books.auth.model.service;

import java.util.List;

import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.kh.books.auth.model.vo.CustomUserDetails;
import com.kh.books.member.model.dao.MemberMapper;
import com.kh.books.member.model.vo.Member;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {
	
	private final MemberMapper memberMapper;
	
	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		Member member = memberMapper.findByMemberId(username);
		
		if(member == null) {
			throw new UsernameNotFoundException("존재하지 않는 회원입니다.");
		}
		
		return CustomUserDetails.builder()
								.username(member.getMemberId())
								.password(member.getMemberPwd())
								.memberName(member.getMemberName())
								.role(member.getRole())
								.status(member.getStatus())
								.createDate(member.getCreateDate())
								.authorities(List.of(new SimpleGrantedAuthority(member.getRole())))
								.build();
	}
}
