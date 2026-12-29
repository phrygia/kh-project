package com.kh.books.member.model.dao;

import org.apache.ibatis.annotations.Mapper;

import com.kh.books.member.model.vo.Member;

@Mapper
public interface MemberMapper {

	int countByMemberId(String memberId);

	Member findByMemberId(String memberId);

	int insertMember(Member member);
}
