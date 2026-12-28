package com.kh.books.member.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.kh.books.member.dto.MemberDto;
import com.kh.books.member.model.service.MemberService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@RequestMapping("/api/members")
@RequiredArgsConstructor
@CrossOrigin("*")

public class MemberController {
	
	private final MemberService memberService;
	
	@GetMapping("/check-id")
	public ResponseEntity<Void> checkDuplicateId(@RequestParam(name="memberId") String memberId) {
		memberService.countByMemberId(memberId);
		return ResponseEntity.status(HttpStatus.OK).build();
	}
	
	
	@PostMapping
	public ResponseEntity<Void> insertMember(@Valid @RequestBody MemberDto member) {
		memberService.insertMember(member);
		return ResponseEntity.status(HttpStatus.CREATED).build();
	}
}
