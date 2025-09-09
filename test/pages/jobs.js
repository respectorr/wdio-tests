class JobsPage{

    get jobsSearchbtn() { return $('input[value="Знайти"]') }  
    get jobsResult() { return $('a[href="https://jobs.dou.ua/vacancies/?exp=0-1&from=maybe"]') }  

    async clickOnJobsSerachbtn(){
        await this.jobsSearchbtn.click()
    }

}

export default new JobsPage()