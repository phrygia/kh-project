package com.kh.book.member.model.dao;

import org.apache.ibatis.annotations.Mapper;

import com.kh.book.member.model.vo.Member;

@Mapper
public interface MemberMapper {

	int countByMemberId(String memberId);

	int insertMember(Member member);
}
