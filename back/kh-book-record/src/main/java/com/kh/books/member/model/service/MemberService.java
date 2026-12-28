package com.kh.books.member.model.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.kh.books.exception.DuplicateIdException;
import com.kh.books.member.dto.MemberDto;
import com.kh.books.member.model.dao.MemberMapper;
import com.kh.books.member.model.vo.Member;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class MemberService {
	
	private final MemberMapper memberMapper;
	private final PasswordEncoder passwordEncoder;
	
	
	@Transactional
	public int insertMember(MemberDto member) {
		// id 중복 체크 
		countByMemberId(member.getMemberId());
		
		Member m = Member.create(member.getMemberId(), 
								 passwordEncoder.encode(member.getMemberPwd()), 
								 member.getMemberName());
		
		return memberMapper.insertMember(m);
	}
	
//	public int findByMemberId(String memberId) {
//		int count = countByMemberId(memberId);
//		
//		if(count > 0) {
//			throw new DuplicateIdException("이미 존재하는 아이디 입니다.");
//		}
//	}
	
	public void countByMemberId(String memberId) {
		int count = memberMapper.countByMemberId(memberId);
		
		log.info("멤버 id : {}" , memberId);
		
		if(count > 0) {
			throw new DuplicateIdException("이미 존재하는 아이디 입니다.");
		}
	}
	
}
